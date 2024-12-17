import React from 'react'
import './faq.css';
import { useState } from 'react';

const Faq = () => {
    
    const [selected, setSelected] = useState(null);
    const toggle =(item) =>{
       if(selected === item){
        return setSelected(null)
       } 
       setSelected(item)
    }
    return (
        <div className='faq'>
            <div className="accordion">
                {data.map((item, index) => (
                   <div className="item">
                    <div className="title" onClick={()=>toggle(item)}>
                        <h2>{item.question +"-"+ (+ index + 1)}</h2>
                        <span>{selected ===item ? ' - ':' + '}</span>
                    </div>
                    <div className={selected ===item ? 'content show':' content '}>{item.answer}</div>
                   </div>
                ))}
            </div>
        </div>
    )
}

const data = [
    {
        question: "Question",
        answer: " ipsum dolor sit amet consectetur adipisicing elit. Inventore tenetur, adipisci voluptas tempore nisi officia iste ducimus? Porro cupiditate hic officia quibusdam? Velit quo error quas distinctio qui vitae? Dolorum, voluptate velit! Quod accusamus, voluptatem quam dolor, ratione molestiae magnam dolorum, sed enim commodi nulla animi molestias aliquid laudantium tenetur alias id ex? Quae quod, deleniti eos voluptate quia qui cumque sunt natus quis perferendis quisquam quas reiciendis optio delectus, praesentium autem architecto repellat! Aut architecto, atque alias ipsum deleniti libero odit qui repellendus cumque vero amet at sit exercitationem fuga, provident accusamus? Fuga perferendis cum voluptate sed incidunt! Ex!",
    },
    {
        question: "Question",
        answer: " ipsum dolor sit amet consectetur adipisicing elit. Inventore tenetur, adipisci voluptas tempore nisi officia iste ducimus? Porro cupiditate hic officia quibusdam? Velit quo error quas distinctio qui vitae? Dolorum, voluptate velit! Quod accusamus, voluptatem quam dolor, ratione molestiae magnam dolorum, sed enim commodi nulla animi molestias aliquid laudantium tenetur alias id ex? Quae quod, deleniti eos voluptate quia qui cumque sunt natus quis perferendis quisquam quas reiciendis optio delectus, praesentium autem architecto repellat! Aut architecto, atque alias ipsum deleniti libero odit qui repellendus cumque vero amet at sit exercitationem fuga, provident accusamus? Fuga perferendis cum voluptate sed incidunt! Ex!",
    },
    {
        question: "Question",
        answer: " ipsum dolor sit amet consectetur adipisicing elit. Inventore tenetur, adipisci voluptas tempore nisi officia iste ducimus? Porro cupiditate hic officia quibusdam? Velit quo error quas distinctio qui vitae? Dolorum, voluptate velit! Quod accusamus, voluptatem quam dolor, ratione molestiae magnam dolorum, sed enim commodi nulla animi molestias aliquid laudantium tenetur alias id ex? Quae quod, deleniti eos voluptate quia qui cumque sunt natus quis perferendis quisquam quas reiciendis optio delectus, praesentium autem architecto repellat! Aut architecto, atque alias ipsum deleniti libero odit qui repellendus cumque vero amet at sit exercitationem fuga, provident accusamus? Fuga perferendis cum voluptate sed incidunt! Ex!",
    },
    {
        question: "Question",
        answer: " ipsum dolor sit amet consectetur adipisicing elit. Inventore tenetur, adipisci voluptas tempore nisi officia iste ducimus? Porro cupiditate hic officia quibusdam? Velit quo error quas distinctio qui vitae? Dolorum, voluptate velit! Quod accusamus, voluptatem quam dolor, ratione molestiae magnam dolorum, sed enim commodi nulla animi molestias aliquid laudantium tenetur alias id ex? Quae quod, deleniti eos voluptate quia qui cumque sunt natus quis perferendis quisquam quas reiciendis optio delectus, praesentium autem architecto repellat! Aut architecto, atque alias ipsum deleniti libero odit qui repellendus cumque vero amet at sit exercitationem fuga, provident accusamus? Fuga perferendis cum voluptate sed incidunt! Ex!",
    }


]
export default Faq
