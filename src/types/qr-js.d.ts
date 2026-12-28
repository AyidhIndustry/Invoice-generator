declare module 'qr.js' {
  type ErrorCorrectLevel = { L: number; M: number; Q: number; H: number }

  function qr(
    data: string,
    options?: { typeNumber?: number; errorCorrectLevel?: number },
  ): { modules: boolean[][] }

  namespace qr {
    const ErrorCorrectLevel: ErrorCorrectLevel
  }

  export = qr
}
