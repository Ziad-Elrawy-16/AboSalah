// The API already returns Arabic messages, so this only adds a clear "server unreachable" message.
export const errMsg = (e) =>
  e?.isAxiosError && !e.response ? 'تعذر الاتصال بالخادم. تأكد أن الباك إند يعمل ثم حاول مرة أخرى'
    : e?.response?.data?.message || 'حدث خطأ غير متوقع، حاول مرة أخرى';
