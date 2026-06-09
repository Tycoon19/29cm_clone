import type { SizeTable as SizeTableType } from "@/lib/data"

export function SizeTable({ table }: { table: SizeTableType }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-center text-[14px]">
        <thead>
          <tr className="bg-muted">
            {table.columns.map((col) => (
              <th
                key={col}
                className="border border-border px-4 py-4 font-bold text-foreground"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.size}>
              <td className="border border-border px-4 py-4 text-foreground">{row.size}</td>
              {row.values.map((v, i) => (
                <td key={i} className="border border-border px-4 py-4 text-muted-foreground">
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
