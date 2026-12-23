const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`;

export interface CaseStudy {
  client: string;
  kind: string;
  title: string;
  text: string;
  cta: string;
  image: { src: string; alt: string };
  result: { title: string; text: string };
  dialog: { title: string; text: string };
}

export const CASES: CaseStudy[] = [
  {
    client: "FitACheck",
    kind: "Case study · Custom tailoring",
    title: "Body measurements from everyday photos",
    text: "Farshore helped FitACheck build its first working prototype for estimating body measurements from photos for custom tailoring.",
    cta: "Read case study",
    image: { src: "/assets/photos/cases/fitacheck.jpg", alt: "Phone showing body measurements" },
    result: { title: "First prototype", text: "built and working" },
    dialog: {
      title: "Body measurements from everyday photos",
      text: "FitACheck: a first working prototype for estimating body measurements from photos for custom tailoring.",
    },
  },
  {
    client: "Elmbridge Systems",
    kind: "Illustrative scenario · Engineering handover",
    title: "A handover their own team could run",
    text: "“The real test was month-end. Our own team ran billing and fixed a missed renewal on its first try.”",
    cta: "Read scenario",
    image: { src: pexels(3184356), alt: "A team working together in an office" },
    result: { title: "First try", text: "to fix a missed renewal" },
    dialog: {
      title: "Engineering handover",
      text: "Illustrative scenario, Elmbridge Systems: the client’s own team runs month-end billing after handover.",
    },
  },
  {
    client: "Alder Freight",
    kind: "Illustrative scenario · Launch readiness",
    title: "Ready for the first shippers",
    text: "“We could invite our first shippers because dispatch knew exactly what to do if a booking failed.”",
    cta: "Read scenario",
    image: { src: pexels(4484155), alt: "A warehouse worker using a tablet" },
    result: { title: "First shippers", text: "invited with a plan for failed bookings" },
    dialog: {
      title: "Launch readiness",
      text: "Illustrative scenario, Alder Freight: dispatch knows what to do when a booking fails.",
    },
  },
];
