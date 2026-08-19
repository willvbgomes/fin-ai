export const OrderedList = ({ items }: { items: string[] }) => (
  <ol className="text-muted-foreground ml-6 list-decimal text-sm leading-relaxed">
    {items.map((item, index) => (
      <li key={index} className="pl-1">
        {item}
      </li>
    ))}
  </ol>
)
