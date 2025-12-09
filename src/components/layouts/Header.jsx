
import Container from '../Container'
import Flex from '../Flex'
import Image from '../Image'
import logo from '../../assets/Logo.png'
import { Link } from 'react-router-dom'

const Header = () => {
  return (

    <div className="py-8">
      <Container>
        <Flex>
          <div className="w-[40%]">
            <Link to={'/'}>
              <Image imgSrc={logo} />
            </Link>
          </div>
          <div className="w-[60%]">
            <ul className='flex gap-x-9'>
              <li className='font-dmFont text-[#767676] text-base hover:text-black hover:font-extrabold duration-300'>
                <Link to={'/'}>Home</Link></li>
              <li className='font-dmFont text-[#767676] text-base hover:text-black hover:font-extrabold duration-300'>
                <Link to={'/shop'}>Shop</Link></li>
              <li className='font-dmFont text-[#767676] text-base hover:text-black hover:font-extrabold duration-300'>
                <Link to={'/about'}>About</Link></li>
              <li className='font-dmFont text-[#767676] text-base hover:text-black hover:font-extrabold duration-300'>
                <Link to={'/contact'}>Contact</Link></li>
            </ul>
          </div>
        </Flex>
      </Container>
    </div>
  )
}

export default Header