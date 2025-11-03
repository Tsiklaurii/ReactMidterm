import React, { useState } from 'react'
import { Back, Front } from './Cards'

const Content = () => {
    const [name, setName] = useState("JANE APPLESEED");
    const [number, setNumber] = useState("0000 0000 0000 0000");
    const [month, setMonth] = useState("00");
    const [year, setYear] = useState("00");
    const [cvc, setCvc] = useState("232");

    // const numberRegEx = /^[0-9]{16}$/;
    // const numberRegEx = /^\d+$/;
    // if (number.trim() === "" || !numberRegEx.test(number)) {
    //     alert("მხოლოდ ციფრები");
    //     console.log(number)
    //     return;
    // }
    
    const info = { number, name, month, year, cvc };
    const addInfo = () => {
        localStorage.setItem("info", JSON.stringify(info));
    };

    return (
        <div className='content'>
            <div className='cards'>
                <Front
                    number={number}
                    name={name}
                    month={month}
                    year={year}
                />

                <Back
                    cvc={cvc}
                />
            </div>

            <div className='form'>
                <h3>CARDHOLDER NAME</h3>
                <input className='name_input' type="text" placeholder="e.g. Jane Appleseed" value={name} onChange={(e) => setName(e.target.value)} />
                <h3>CARD NUMBER</h3>
                <input type="number" placeholder='e.g. 1234 5678 9123 0000' value={number} onChange={(e) => setNumber(e.target.value)} />
                <div className='date_cvc'>
                    <div>
                        <h3>EXP. DATE (MM/YY)</h3>
                        <div className='date'>
                            <input type="number" placeholder="MM" value={month} onChange={(e) => setMonth(e.target.value)} />
                            <input type="number" placeholder="YY" value={year} onChange={(e) => setYear(e.target.value)} />
                        </div>
                    </div>
                    <div className='cvc'>
                        <h3>CVC</h3>
                        <input type="number" placeholder="e.g. 123" value={cvc} onChange={(e) => setCvc(e.target.value)} />
                    </div>
                </div>
                <button className='confirm_btn' onClick={addInfo}>Confirm</button>
            </div >
        </div>
    )
}

export default Content