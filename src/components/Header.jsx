import AddToCart from "./AddToCart";

export default function Header(){
  return (
    <header className="header">
      <div className="logo">ShopKart</div>

      <nav className="nav">
        <a href="#">Home</a>
        <a href="#">Products</a>
        <a href="#">About</a>
      </nav>
      <AddToCart />
    </header>

  )
}