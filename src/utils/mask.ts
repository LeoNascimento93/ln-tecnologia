export const onlyDigits = (s?: string) => (s || "").replace(/\D/g, "");

export const formatCEP = (value?: string) => {
  const d = onlyDigits(value);
  if (!d) return "";
  if (d.length <= 5) return d;
  return `${d.slice(0, 5)}-${d.slice(5, 8)}`;
};

export const formatPhone = (value?: string) => {
  const d = onlyDigits(value);
  if (!d) return "";
  // (XX) XXXXX-XXXX or (XX) XXXX-XXXX
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10)
    return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7, 11)}`;
};
