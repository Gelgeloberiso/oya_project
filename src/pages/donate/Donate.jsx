import './donate.css';
// import sinkeBank from './../../assets/logo/siinqee-bank.jpg'
import banks from './../../data/BankData'
export default function Donate() {
  const bank = [...banks]
  return (
    
      <div className='donate'>

        {
        
          bank.map((bnk, index) => {
            return (
              <div key={index} className='donate-card-container py-5 gap-0 '>

                <div className="donate-card">
                  <div className="bank-logo"><img src={bnk.logo} alt="" /></div>
                  <div className="account-no ">
                    <h1 className='text-1xl font-bold'>{bnk.bankName}</h1>
                    <h1 className='text-1xl font-bold'>Account Holder : <u>{bnk.accountName}</u></h1>
                    <h2>{bnk.accountNo}</h2>
                  </div>

                </div>

              </div>
            )

          })
        }



      </div>
    
  )
}
