import { generateFormationCaseField } from '@/api/formation-case-fields';
import { CaseProfileBuilderActions } from '@/store/builders/caseProfileBuilder';
import { CurrentFormationCaseActions } from '@/store/current/currentFormationCase';
import type { AppThunk } from '@/store';

export type FormationCaseFieldKey =
  | 'working_name'
  | 'legal_name'
  | 'mission_statement'
  | 'charitable_purpose_summary'
  | 'address_street'
  | 'address_city'
  | 'address_state'
  | 'address_zip'
  | 'ein'
  | 'fiscal_year_end_month'
  | 'irs_exemption_status';

/**
 * Generate a profile field via AI; returns text for the caller to apply to draft.
 * Does not auto-save to the case.
 */
export const generateFormationCaseFieldThunk =
  (
    fieldKey: FormationCaseFieldKey,
  ): AppThunk<Promise<{ code: 200 | 400 | 500; text?: string }>> =>
  async (dispatch, getState) => {
    const caseId = getState().currentFormationCase.id;
    if (!caseId) {
      return { code: 400 };
    }

    dispatch(CaseProfileBuilderActions.setGeneratingFieldKey(fieldKey));
    dispatch(CaseProfileBuilderActions.setGenerateError(null));

    const result = await generateFormationCaseField({
      formationCaseId: caseId,
      fieldKey,
    });

    dispatch(CaseProfileBuilderActions.setGeneratingFieldKey(null));

    if (!result.success || !result.data) {
      dispatch(
        CaseProfileBuilderActions.setGenerateError(result.error ?? 'Generate failed'),
      );
      return { code: result.httpStatus === 400 ? 400 : 500 };
    }

    return { code: 200, text: result.data.text };
  };

/**
 * Apply generated text into currentFormationCase draft (caller still saves via update thunk).
 */
export const applyGeneratedFieldToCurrentCase =
  (fieldKey: FormationCaseFieldKey, text: string): AppThunk<void> =>
  (dispatch, getState) => {
    const current = getState().currentFormationCase;
    const address = { ...(current.registered_office_address ?? {}) };

    if (fieldKey === 'address_street') {
      dispatch(
        CurrentFormationCaseActions.patchCurrentFormationCase({
          registered_office_address: { ...address, street: text },
        }),
      );
      return;
    }
    if (fieldKey === 'address_city') {
      dispatch(
        CurrentFormationCaseActions.patchCurrentFormationCase({
          registered_office_address: { ...address, city: text },
        }),
      );
      return;
    }
    if (fieldKey === 'address_state') {
      dispatch(
        CurrentFormationCaseActions.patchCurrentFormationCase({
          registered_office_address: { ...address, state: text },
        }),
      );
      return;
    }
    if (fieldKey === 'address_zip') {
      dispatch(
        CurrentFormationCaseActions.patchCurrentFormationCase({
          registered_office_address: { ...address, zip: text },
        }),
      );
      return;
    }
    if (fieldKey === 'fiscal_year_end_month') {
      const parsed = parseInt(text, 10);
      dispatch(
        CurrentFormationCaseActions.patchCurrentFormationCase({
          fiscal_year_end_month: Number.isNaN(parsed) ? null : parsed,
        }),
      );
      return;
    }
    if (fieldKey === 'irs_exemption_status') {
      dispatch(
        CurrentFormationCaseActions.patchCurrentFormationCase({
          irs_exemption_status: text as typeof current.irs_exemption_status,
        }),
      );
      return;
    }

    dispatch(
      CurrentFormationCaseActions.patchCurrentFormationCase({
        [fieldKey]: text,
      } as Partial<typeof current>),
    );
  };
