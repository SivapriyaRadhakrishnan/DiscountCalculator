import React, { useState } from 'react';

function DiscountCalculate() {
  const [originalPrice, setOriginalPrice] = useState('');
  const [discountPrice, setDiscountPrice] = useState('');
  const [finalPrice, setFinalPrice] = useState(null);
  const [discountAmount, setDiscountAmount] = useState(null);

  const calculateDiscount = () => {
    const original = parseFloat(originalPrice);
    const discount = parseFloat(discountPrice);

    if (isNaN(original) || isNaN(discount)) {
      setFinalPrice(null);
      setDiscountAmount(null);
      alert('Please enter valid numbers');
      return;
    }

    const amountSaved = original * (discount / 100);
    const finalAmount = original - amountSaved;

    setDiscountAmount(amountSaved.toFixed(2));
    setFinalPrice(finalAmount.toFixed(2));
  };

  return (
    <div class="container">
        
      <div className="">
        <h1 className="">
          Discount Calculator
        </h1>

        <div className="mb-4">
          <label className="">Original Price:</label>
          <input
            type="number"
            value={originalPrice}
            onChange={(e) => setOriginalPrice(e.target.value)}
           
            className=""
          />
        </div>

        <div className="mb-4">
          <label className="">Discount Percentage:</label>
          <input
            type="number"
            value={discountPrice}
            onChange={(e) => setDiscountPrice(e.target.value)}
           
         />
        </div>

        <button
          onClick={calculateDiscount}
          className=""
        >
          Calculate
        </button>

        {finalPrice && (
          <div className="">
            <h2 className="">
              Discount Amount: ${discountAmount}
            </h2>
            <h2 className="">
              Final Price: ${finalPrice}
            </h2>
          </div>
        )}
      </div>
    </div>
  );
}

export default DiscountCalculate;
