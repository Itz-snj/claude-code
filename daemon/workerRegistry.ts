export async function runDaemonWorker(_kind: string) {
  console.error('Error: daemon mode is not available in this build');
  process.exit(1);
}
