import { useState } from 'react';
import CountUp from 'react-countup';
import ScrollTrigger from 'react-scroll-trigger';

const NumberCounter = () => {
    const [counterState, setCounterState] = useState(false)
    return (
        
        <div className='lg:px-40 md:px-20 sm:px-5 lg:py-12 md:py-5 sm:py-30'>
            <ScrollTrigger
                onEnter={() => setCounterState(true)}
                onExit={() => setCounterState(false)}>
                <div className="grid lg:gap-1.5  justify-center items-center lg:grid-cols-5 md:grid-cols-2 sm:grid-cols-4 text-center sm:px-0">
                    <div className='m-2 w-auto'>
                        <h2 className='text-4xl font-bold overflow-hidden'>
                            {counterState &&
                                <CountUp
                                    start={0}
                                    end={21}>
                                    duration={2.75}
                                </CountUp>}
                        </h2>
                        <p className='py-2 text-2xl  font-medium'>Zone</p>
                    </div>
                    <div className='m-2 w-auto'>
                        <h2 className='text-4xl font-bold overflow-hidden'>
                            {counterState &&
                                <CountUp
                                    start={0}
                                    end={23}>
                                    duration={2.75}
                                </CountUp>}
                        </h2>
                        <p className='py-2 text-2xl  font-medium'>Town</p>
                    </div>
                    <div>
                        <h2 className='text-4xl font-bold  overflow-hidden'>
                            {
                                counterState &&
                                <CountUp
                                    start={0}
                                    end={399}>
                                    duration={5.75}
                                </CountUp>}
                        </h2>
                        <p className='py-2 text-2xl  font-medium'>Wereda</p>
                    </div>

                    <div className=''>
                        <h2 className='text-4xl font-bold  overflow-hidden'>
                            {
                                counterState &&
                                <CountUp
                                    start={0}
                                    end={7252}>
                                    duration={5.75}
                                </CountUp>}
                        </h2>
                        <p className='py-2 text-2xl  font-medium'>Kebele</p>
                    </div>

                    <div>
                        <h2 className='text-4xl font-bold  overflow-hidden'>
                            {
                                counterState &&
                                <CountUp
                                    start={0}
                                    end={1672060}>
                                    duration={2.75}
                                </CountUp>}
                        </h2>
                        <p className='py-2 text-2xl  font-medium overflow-hidden'>Members</p>
                    </div>
                </div>
            </ScrollTrigger>
        </div>
    )
}

export default NumberCounter
