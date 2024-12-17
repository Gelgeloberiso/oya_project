import { useState } from 'react';
import CountUp from 'react-countup';
import ScrollTrigger from 'react-scroll-trigger';

const NumberCounter = () => {
    const [counterState, setCounterState] = useState(false)
    return (
        <div className='px-40 py-12'>
            <ScrollTrigger
                onEnter={() => setCounterState(true)}
                onExit={() => setCounterState(false)}>
                <div className="grid grid-cols-4 text-center px-20 pt-5">
                    <div className=''>
                        <h2 className='text-5xl font-bold text-[#262626] overflow-hidden'>
                            {counterState &&
                                <CountUp
                                    start={0}
                                    end={23}>
                                    duration={5.75}
                                </CountUp>}
                        </h2>
                        <p className='py-2 text-2xl text-[#595959] font-medium'>Zone</p>
                    </div>

                    <div>
                        <h2 className='text-5xl font-bold text-[#262626] overflow-hidden'>
                            {
                                counterState &&
                                <CountUp
                                    start={0}
                                    end={399}>
                                    duration={5.75}
                                </CountUp>}
                        </h2>
                        <p className='py-2 text-2xl text-[#595959] font-medium'>Wereda</p>
                    </div>

                    <div className=''>
                        <h2 className='text-5xl font-bold text-[#262626] overflow-hidden'>
                          {
                            counterState &&
                            <CountUp
                                start={0}
                                end={7252}>
                                duration={5.75}
                            </CountUp>}
                        </h2>
                        <p className='py-2 text-2xl text-[#595959] font-medium'>Kebele</p>
                    </div>

                    <div>
                        <h2 className='text-5xl font-bold text-[#262626] overflow-hidden'>
                          { 
                          counterState &&
                            <CountUp
                                start={1000}
                                end={1672060}>
                                duration={2.75}
                            </CountUp>}
                        </h2>
                        <p className='py-2 text-2xl text-[#595959] font-medium overflow-hidden'>Youth Group</p>
                    </div>
                </div>
            </ScrollTrigger>
        </div>
    )
}

export default NumberCounter
