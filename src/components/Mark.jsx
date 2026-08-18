export default function Mark({ small = false }) {
  return <span className={'mark' + (small ? ' small' : '')} aria-hidden="true"><i /><i /><i /></span>;
}
