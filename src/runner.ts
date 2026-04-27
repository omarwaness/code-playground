const code = await new Response(process.stdin).text();

(async () => {
  try {
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    const fn = new AsyncFunction(code);

    const result = await fn();

    if (result !== undefined) {
      console.log("=>", result);
    }
  } catch (err) {
    console.error(err instanceof Error ? err.message : err);
  }
})();