// Plugin do harness Opencode para Microbots.Core.Identity
// Fornece a ferramenta `run_tests` e o stop hook que executa os testes
// quando o agente finaliza, reportando falhas de volta (limite de duas tentativas).

import { execFile } from "node:child_process";
import { promisify } from "node:util";

const exec = promisify(execFile);

const REPO_ROOT = process.cwd();

interface TestResult {
  passed: boolean;
  failed: number;
  passedCount: number;
  total: number;
  output: string;
}

function parseDotnetTestOutput(output: string): TestResult {
  const failedMatch = output.match(/Failed:\s+(\d+)/i);
  const passedMatch = output.match(/Passed:\s+(\d+)/i);
  const skippedMatch = output.match(/Skipped:\s+(\d+)/i);
  const totalMatch = output.match(/Total:\s+(\d+)/i);

  const failed = failedMatch ? parseInt(failedMatch[1], 10) : 0;
  const passedCount = passedMatch ? parseInt(passedMatch[1], 10) : 0;
  const total = totalMatch ? parseInt(totalMatch[1], 10) : 0;

  return {
    passed: failed === 0 && total > 0,
    failed,
    passedCount,
    total,
    output,
  };
}

async function runTests(): Promise<TestResult> {
  try {
    const { stdout, stderr } = await exec("dotnet", ["test"], {
      cwd: REPO_ROOT,
      maxBuffer: 10 * 1024 * 1024,
    });
    const output = `${stdout}\n${stderr}`;
    return parseDotnetTestOutput(output);
  } catch (err: any) {
    const output = err.stdout ? `${err.stdout}\n${err.stderr}` : String(err);
    return {
      passed: false,
      failed: -1,
      passedCount: 0,
      total: 0,
      output,
    };
  }
}

function formatTestReport(result: TestResult, attempt?: number): string {
  const attemptPrefix = attempt !== undefined ? `Tentativa ${attempt} de 2:\n\n` : "";
  if (result.passed) {
    return (
      `${attemptPrefix}` +
      `✅ Testes passando.\n` +
      `Passed: ${result.passedCount}, Failed: ${result.failed}, Total: ${result.total}\n\n` +
      `Output:\n${result.output}`
    );
  }
  return (
    `${attemptPrefix}` +
    `❌ Testes falharam.\n` +
    `Passed: ${result.passedCount}, Failed: ${result.failed}, Total: ${result.total}\n\n` +
    `Output:\n${result.output}`
  );
}

export default {
  name: "harness",
  description: "Ferramentas de harness: execucao de testes e stop hook.",
  version: "1.0.0",

  tools: [
    {
      name: "run_tests",
      description:
        "Executa a suíte de testes (`dotnet test`) e reporta o resultado. Use para verificar o trabalho antes de reportar como pronto.",
      parameters: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: async () => {
        const result = await runTests();
        return formatTestReport(result);
      },
    },
  ],

  hooks: {
    // Stop hook: executado quando o agente sinaliza que terminou.
    // Executa os testes e, se falharem, reporta de volta ao agente,
    // com limite de duas tentativas antes de parar.
    onStop: async ({ attempt = 1 }: { attempt?: number } = {}) => {
      const result = await runTests();

      if (result.passed) {
        return {
          continue: true,
          message: formatTestReport(result, attempt),
        };
      }

      // Falhou: reporta de volta ao agente.
      if (attempt < 2) {
        return {
          continue: false,
          message:
            formatTestReport(result, attempt) +
            "\n\nOs testes falharam. Corrija o codigo e tente novamente. "
            + `Esta eh a tentativa ${attempt} de 2.`,
          retry: true,
          nextAttempt: attempt + 1,
        };
      }

      // Limite de duas tentativas atingido: para sem prosseguir.
      return {
        continue: false,
        message:
          formatTestReport(result, attempt) +
          "\n\nLimite de duas tentativas atingido. Os testes continuam falhando. "
          + "Pare e solicite revisao humana antes de prosseguir.",
        stop: true,
      };
    },
  },
};
