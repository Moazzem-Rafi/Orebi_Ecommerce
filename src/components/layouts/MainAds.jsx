import Container from '../Container'
import Flex from '../Flex'
import Image from '../Image'
import { Link } from 'react-router-dom'
import adsOne from '/src/assets/adsOne.png'
import adsTwo from '/src/assets/adsTwo.png'
import adsThree from '/src/assets/adsThree.png'

const MainAds = () => {
    return (
        <div className="py-[140px]">
              <Container>
                <Flex className="justify-between gap-x-8">
                  <div className="leftSide w-1/2 relative">
                   <Link to={'/shop'}>
                   <Image imgsrc={adsOne}/>
                   </Link>
                  </div>
                  <div className="rightSide w-1/2 relative">
                  <div className=" pb-8">
                    <Link to={'/shop'}>
                    <Image imgsrc={adsTwo}/>
                    </Link>
                  </div>
                  <div>
                    <Link to={'/shop'}>
                    <Image imgsrc={adsThree}/>
                    </Link>
                  </div>
                  </div>
                </Flex>
              </Container>
            </div>
    )
}

export default MainAds