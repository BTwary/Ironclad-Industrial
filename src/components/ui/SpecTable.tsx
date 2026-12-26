import type { Spec } from '../../types';

export default function SpecTable({ specs }: { specs: Spec[] }) {
  return (
    <div className="overflow-x-auto border border-slate-200">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">
          Technical specifications — demonstration data
        </caption>
        <tbody>
          {specs.map((spec, index) => (
            <tr
              key={spec.label}
              className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}
            >
              <th
                scope="row"
                className="w-2/5 border-b border-slate-200 px-4 py-3 align-top font-semibold text-navy"
              >
                {spec.label}
              </th>
              <td className="border-b border-slate-200 px-4 py-3 text-slate-600">
                {spec.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}