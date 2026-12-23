/** The group's R mark, drawn from the logo file used across the Rafiei products. */
const RafieiMark = ({ className, title }: { className?: string; title?: string }) => (
  <svg viewBox="382 490 1156 939" className={className} fill="currentColor" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
    <path d="M499 490H1113A342 342 0 0 1 1281 1130L1538 1429H1407C1347 1427 1291 1400 1252 1357L943 1002H1113A170.5 170.5 0 0 0 1113 661H745C681 661 622 632 580 585Z" />
    <path d="M382 746H848C911 746 968 773 1010 818L1094 917H757L1199 1429H1065C1005 1427 950 1400 911 1357Z" />
  </svg>
);

export default RafieiMark;
