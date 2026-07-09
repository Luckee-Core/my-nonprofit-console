'use client';

import { useEffect, useState } from 'react';
import type { FormationCase, FormationAddress, IrsExemptionStatus } from '@/model/formation';
import { useAppDispatch, useAppSelector } from '@/store';
import {
  applyGeneratedFieldToCurrentCase,
  generateFormationCaseFieldThunk,
  updateFormationCaseThunk,
  type FormationCaseFieldKey,
} from '@/store/thunks';

type CaseProfileFieldsProps = {
  showWorkingName?: boolean;
  showMission?: boolean;
  showCharitablePurpose?: boolean;
  showLegalName?: boolean;
  showAddress?: boolean;
  showEin?: boolean;
  showFiscalYear?: boolean;
  showIrsExemption?: boolean;
};

type DraftState = {
  working_name: string;
  legal_name: string;
  mission_statement: string;
  charitable_purpose_summary: string;
  ein: string;
  fiscal_year_end_month: number | null;
  irs_exemption_status: IrsExemptionStatus;
  street: string;
  city: string;
  state: string;
  zip: string;
};

type InnerProps = CaseProfileFieldsProps & {
  caseData: FormationCase;
};

const draftsFromCase = (caseData: FormationCase): DraftState => ({
  working_name: caseData.working_name,
  legal_name: caseData.legal_name,
  mission_statement: caseData.mission_statement,
  charitable_purpose_summary: caseData.charitable_purpose_summary,
  ein: caseData.ein,
  fiscal_year_end_month: caseData.fiscal_year_end_month,
  irs_exemption_status: caseData.irs_exemption_status,
  street: caseData.registered_office_address?.street ?? '',
  city: caseData.registered_office_address?.city ?? '',
  state: caseData.registered_office_address?.state ?? 'PA',
  zip: caseData.registered_office_address?.zip ?? '',
});

/**
 * Editable formation case profile fields with per-field AI Generate (ASM pattern).
 * Generate drafts into the input; blur (or post-generate save) persists via case PATCH.
 */
const CaseProfileFieldsInner = ({
  caseData,
  showWorkingName = false,
  showMission = false,
  showCharitablePurpose = false,
  showLegalName = false,
  showAddress = false,
  showEin = false,
  showFiscalYear = false,
  showIrsExemption = false,
}: InnerProps) => {
  const dispatch = useAppDispatch();
  const caseFieldError = useAppSelector((s) => s.checklistBuilder.caseFieldError);
  const caseProfileBuilder = useAppSelector((s) => s.caseProfileBuilder);
  const { generatingFieldKey, generateError } = caseProfileBuilder;

  const [drafts, setDrafts] = useState<DraftState>(() => draftsFromCase(caseData));

  useEffect(() => {
    setDrafts(draftsFromCase(caseData));
  }, [caseData.id]);

  const save = (patch: Record<string, unknown>) => {
    void dispatch(updateFormationCaseThunk({ id: caseData.id, ...patch }));
  };

  const saveAddress = (next: FormationAddress) => {
    save({ registered_office_address: next });
  };

  const persistGenerated = (fieldKey: FormationCaseFieldKey, text: string) => {
    if (fieldKey === 'address_street') {
      const next = {
        street: text,
        city: drafts.city,
        state: drafts.state,
        zip: drafts.zip,
      };
      setDrafts((d) => ({ ...d, street: text }));
      saveAddress(next);
      return;
    }
    if (fieldKey === 'address_city') {
      const next = {
        street: drafts.street,
        city: text,
        state: drafts.state,
        zip: drafts.zip,
      };
      setDrafts((d) => ({ ...d, city: text }));
      saveAddress(next);
      return;
    }
    if (fieldKey === 'address_state') {
      const next = {
        street: drafts.street,
        city: drafts.city,
        state: text,
        zip: drafts.zip,
      };
      setDrafts((d) => ({ ...d, state: text }));
      saveAddress(next);
      return;
    }
    if (fieldKey === 'address_zip') {
      const next = {
        street: drafts.street,
        city: drafts.city,
        state: drafts.state,
        zip: text,
      };
      setDrafts((d) => ({ ...d, zip: text }));
      saveAddress(next);
      return;
    }
    if (fieldKey === 'fiscal_year_end_month') {
      const parsed = parseInt(text, 10);
      const value = Number.isNaN(parsed) ? null : parsed;
      setDrafts((d) => ({ ...d, fiscal_year_end_month: value }));
      save({ fiscal_year_end_month: value });
      return;
    }
    if (fieldKey === 'irs_exemption_status') {
      const value = text as IrsExemptionStatus;
      setDrafts((d) => ({ ...d, irs_exemption_status: value }));
      save({ irs_exemption_status: value });
      return;
    }
    setDrafts((d) => ({ ...d, [fieldKey]: text }));
    save({ [fieldKey]: text });
  };

  const handleGenerate = async (fieldKey: FormationCaseFieldKey) => {
    const result = await dispatch(generateFormationCaseFieldThunk(fieldKey));
    if (result.code !== 200 || result.text === undefined) {
      return;
    }
    const text = result.text;
    dispatch(applyGeneratedFieldToCurrentCase(fieldKey, text));
    persistGenerated(fieldKey, text);
  };

  return (
    <div className={styles.fields}>
      {caseFieldError ? <p className={styles.error}>{caseFieldError}</p> : null}
      {generateError ? <p className={styles.error}>{generateError}</p> : null}

      {showWorkingName ? (
        <Field
          label="Working name"
          fieldKey="working_name"
          generatingFieldKey={generatingFieldKey}
          onGenerate={() => void handleGenerate('working_name')}
        >
          <input
            className={styles.input}
            value={drafts.working_name}
            onChange={(e) => setDrafts((d) => ({ ...d, working_name: e.target.value }))}
            onBlur={() => save({ working_name: drafts.working_name })}
            placeholder="Display name for this nonprofit"
          />
        </Field>
      ) : null}

      {showMission ? (
        <Field
          label="Mission statement"
          fieldKey="mission_statement"
          generatingFieldKey={generatingFieldKey}
          onGenerate={() => void handleGenerate('mission_statement')}
        >
          <textarea
            className={styles.textarea}
            rows={4}
            value={drafts.mission_statement}
            onChange={(e) => setDrafts((d) => ({ ...d, mission_statement: e.target.value }))}
            onBlur={() => save({ mission_statement: drafts.mission_statement })}
            placeholder="What your nonprofit does and who it serves"
          />
        </Field>
      ) : null}

      {showCharitablePurpose ? (
        <Field
          label="Charitable purpose summary"
          fieldKey="charitable_purpose_summary"
          generatingFieldKey={generatingFieldKey}
          onGenerate={() => void handleGenerate('charitable_purpose_summary')}
        >
          <textarea
            className={styles.textarea}
            rows={3}
            value={drafts.charitable_purpose_summary}
            onChange={(e) =>
              setDrafts((d) => ({ ...d, charitable_purpose_summary: e.target.value }))
            }
            onBlur={() => save({ charitable_purpose_summary: drafts.charitable_purpose_summary })}
            placeholder="501(c)(3) purpose language for filings"
          />
        </Field>
      ) : null}

      {showLegalName ? (
        <Field
          label="Legal name"
          fieldKey="legal_name"
          generatingFieldKey={generatingFieldKey}
          onGenerate={() => void handleGenerate('legal_name')}
        >
          <input
            className={styles.input}
            value={drafts.legal_name}
            onChange={(e) => setDrafts((d) => ({ ...d, legal_name: e.target.value }))}
            onBlur={() => save({ legal_name: drafts.legal_name })}
            placeholder="Exact name for Articles of Incorporation"
          />
        </Field>
      ) : null}

      {showAddress ? (
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>Registered office address (PA)</legend>
          <Field
            label="Street"
            fieldKey="address_street"
            generatingFieldKey={generatingFieldKey}
            onGenerate={() => void handleGenerate('address_street')}
          >
            <input
              className={styles.input}
              value={drafts.street}
              onChange={(e) => setDrafts((d) => ({ ...d, street: e.target.value }))}
              onBlur={() =>
                saveAddress({
                  street: drafts.street,
                  city: drafts.city,
                  state: drafts.state,
                  zip: drafts.zip,
                })
              }
              placeholder="Street"
            />
          </Field>
          <div className={styles.row}>
            <Field
              label="City"
              fieldKey="address_city"
              generatingFieldKey={generatingFieldKey}
              onGenerate={() => void handleGenerate('address_city')}
            >
              <input
                className={styles.input}
                value={drafts.city}
                onChange={(e) => setDrafts((d) => ({ ...d, city: e.target.value }))}
                onBlur={() =>
                  saveAddress({
                    street: drafts.street,
                    city: drafts.city,
                    state: drafts.state,
                    zip: drafts.zip,
                  })
                }
                placeholder="City"
              />
            </Field>
            <Field
              label="State"
              fieldKey="address_state"
              generatingFieldKey={generatingFieldKey}
              onGenerate={() => void handleGenerate('address_state')}
            >
              <input
                className={styles.inputShort}
                value={drafts.state}
                onChange={(e) => setDrafts((d) => ({ ...d, state: e.target.value }))}
                onBlur={() =>
                  saveAddress({
                    street: drafts.street,
                    city: drafts.city,
                    state: drafts.state,
                    zip: drafts.zip,
                  })
                }
                placeholder="State"
              />
            </Field>
            <Field
              label="ZIP"
              fieldKey="address_zip"
              generatingFieldKey={generatingFieldKey}
              onGenerate={() => void handleGenerate('address_zip')}
            >
              <input
                className={styles.inputShort}
                value={drafts.zip}
                onChange={(e) => setDrafts((d) => ({ ...d, zip: e.target.value }))}
                onBlur={() =>
                  saveAddress({
                    street: drafts.street,
                    city: drafts.city,
                    state: drafts.state,
                    zip: drafts.zip,
                  })
                }
                placeholder="ZIP"
              />
            </Field>
          </div>
        </fieldset>
      ) : null}

      {showEin ? (
        <Field
          label="EIN (Employer Identification Number)"
          fieldKey="ein"
          generatingFieldKey={generatingFieldKey}
          onGenerate={() => void handleGenerate('ein')}
        >
          <input
            className={styles.input}
            value={drafts.ein}
            onChange={(e) => setDrafts((d) => ({ ...d, ein: e.target.value }))}
            onBlur={() => save({ ein: drafts.ein })}
            placeholder="XX-XXXXXXX"
          />
        </Field>
      ) : null}

      {showFiscalYear ? (
        <Field
          label="Fiscal year end month (1–12)"
          fieldKey="fiscal_year_end_month"
          generatingFieldKey={generatingFieldKey}
          onGenerate={() => void handleGenerate('fiscal_year_end_month')}
        >
          <input
            className={styles.inputShort}
            type="number"
            min={1}
            max={12}
            value={drafts.fiscal_year_end_month ?? ''}
            onChange={(e) => {
              const parsed = parseInt(e.target.value, 10);
              setDrafts((d) => ({
                ...d,
                fiscal_year_end_month: Number.isNaN(parsed) ? null : parsed,
              }));
            }}
            onBlur={() => save({ fiscal_year_end_month: drafts.fiscal_year_end_month })}
            placeholder="12"
          />
        </Field>
      ) : null}

      {showIrsExemption ? (
        <Field
          label="IRS 501(c)(3) exemption status"
          fieldKey="irs_exemption_status"
          generatingFieldKey={generatingFieldKey}
          onGenerate={() => void handleGenerate('irs_exemption_status')}
        >
          <select
            className={styles.select}
            value={drafts.irs_exemption_status}
            onChange={(e) => {
              const value = e.target.value as IrsExemptionStatus;
              setDrafts((d) => ({ ...d, irs_exemption_status: value }));
              save({ irs_exemption_status: value });
            }}
          >
            <option value="not_started">Not started</option>
            <option value="submitted">Submitted</option>
            <option value="approved">Approved</option>
            <option value="denied">Denied</option>
          </select>
        </Field>
      ) : null}
    </div>
  );
};

export const CaseProfileFields = (props: CaseProfileFieldsProps) => {
  const currentFormationCase = useAppSelector((s) => s.currentFormationCase);
  return <CaseProfileFieldsInner key={currentFormationCase.id} caseData={currentFormationCase} {...props} />;
};

const Field = ({
  label,
  children,
  fieldKey,
  generatingFieldKey,
  onGenerate,
}: {
  label: string;
  children: React.ReactNode;
  fieldKey: FormationCaseFieldKey;
  generatingFieldKey: string | null;
  onGenerate: () => void;
}) => {
  const isGenerating = generatingFieldKey === fieldKey;
  return (
    <div className={styles.field}>
      <div className={styles.labelRow}>
        <label className={styles.label}>{label}</label>
        <button
          type="button"
          className={styles.generateBtn}
          disabled={Boolean(generatingFieldKey)}
          onClick={onGenerate}
        >
          {isGenerating ? 'Generating…' : 'Generate'}
        </button>
      </div>
      {children}
    </div>
  );
};

const styles = {
  fields: `space-y-4`,
  field: ``,
  fieldset: `space-y-2 rounded-lg border border-slate-200 p-3`,
  legend: `text-sm font-medium text-slate-700`,
  labelRow: `mb-1 flex items-center justify-between gap-2`,
  label: `block text-sm font-medium text-slate-700`,
  generateBtn: `rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50`,
  input: `mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm`,
  inputShort: `mt-1 w-full min-w-[80px] rounded-lg border border-slate-300 px-3 py-2 text-sm sm:w-auto`,
  textarea: `mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm`,
  select: `mt-1 rounded-lg border border-slate-300 px-3 py-2 text-sm`,
  row: `flex flex-wrap gap-2`,
  error: `text-sm text-red-600`,
};
