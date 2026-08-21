import { runPublicThreatIntelligenceCycle } from "../server/publicThreatIntelligenceCycle";
import { updateThreatIntelligenceOperationRun } from "../server/db";
import { PUBLIC_THREAT_INTELLIGENCE_OPERATION_KEY } from "../server/threatIntelligenceSchedule";

async function main() {
  const result = await runPublicThreatIntelligenceCycle();
  await updateThreatIntelligenceOperationRun(PUBLIC_THREAT_INTELLIGENCE_OPERATION_KEY, result);
  console.log(JSON.stringify({ ok: true, result }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
