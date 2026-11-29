const eur = new Intl.NumberFormat("es-ES", {style: "currency",currency: "EUR"});
export function formatEUR(value: number | null) {
 return value === null ? "Precio pendiente" : eur.format(value);
}
export function installmentText(_price: number | null, _max: number) {
 return "";
}
