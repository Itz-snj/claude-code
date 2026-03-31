export async function selfHostedRunnerMain(_args: string[]) {
  console.error('Error: self-hosted runner is not available in this build');
  process.exit(1);
}
