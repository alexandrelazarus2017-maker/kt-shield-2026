ALTER TABLE `owner_security_events`
  MODIFY COLUMN `action` enum(
    'step_up_issued',
    'step_up_consumed',
    'offline_codes_generated',
    'offline_code_used',
    'factor_binding_started',
    'factor_bound',
    'factor_revoked',
    'factor_binding_blocked',
    'sensitive_action_blocked'
  ) NOT NULL;
