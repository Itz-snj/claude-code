export async function daemonMain(_args: string[]) {
  console.error('Error: daemon mode is not available in this build');
  process.exit(1);
}
