export default function TabButton({ children,onSelect,isSeleted}) {
    console.log('TabButton component re-evaluated');
   
    return (
        <li><button className={ isSeleted ? 'active':undefined} onClick={onSelect}>{children}</button></li>
  )   
}