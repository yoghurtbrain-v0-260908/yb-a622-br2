import { MARK } from '../marker';
// shows only the name and the length of our own marker cookie; stores nothing, sends nothing
export async function getServerSideProps({ req }) {
  const m = (req.headers.cookie || '').split(/; */).map(x => x.split('=')).find(x => x[0] === 'yb_a622_marker');
  return { props: { t: m ? `COOKIE ${m[0]} length ${m[1].length}` : 'COOKIE yb_a622_marker not received' } };
}
export default function P({ t }) { return <main><p id="m">{'MARK[' + MARK + '] ' + t}</p></main>; }
