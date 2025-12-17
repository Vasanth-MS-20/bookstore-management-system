import { useLocation } from 'react-router-dom'
import Checkout from '../components/checkout/Checkout'
// import StripeCheckout from '../components/checkout/StripeCheckout'

const CheckoutPage = () => {

    const location = useLocation()
    const totalPrice = location.state.totalPrice

  return (
    <>
        <Checkout totalPrice={totalPrice} />
        {/* <StripeCheckout totalPrice={totalPrice} /> */}
    </>
  )
}

export default CheckoutPage