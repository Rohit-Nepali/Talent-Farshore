const logo = (name: string, folder: string) => ({
  name,
  src: `/assets/clients_logo/${folder}_svg/screen.svg`,
});

export const CLIENTS = [
  logo("Arcfield Labs", "arcfield_labs"),
  logo("FormaDesk", "formadesk"),
  logo("Northframe", "northframe"),
  logo("QuarryOps", "quarryops"),
  logo("SignalVale", "signalvale"),
  logo("VellumGrid", "vellumgrid"),
];
