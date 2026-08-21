export function shouldRunReversiblePreapprovalTest(input: {
  accessToken?: string;
  payerEmail?: string;
  explicitOptIn?: string;
}) {
  return Boolean(input.accessToken && input.payerEmail && input.explicitOptIn === "true");
}
