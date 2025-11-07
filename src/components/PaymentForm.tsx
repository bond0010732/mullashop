"use client";

import { PaymentFormInputs, paymentFormSchema } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, ShoppingCart , CheckCircle} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";

import { useState } from "react";

const PaymentForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PaymentFormInputs>({
    resolver: zodResolver(paymentFormSchema),
  });


    const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();

    // Simulate successful checkout after 1.5s
    setTimeout(() => {
      setShowModal(true);
    }, 1500);
  };

    const closeModal = () => setShowModal(false);

  const router = useRouter();
    const [showModal, setShowModal] = useState(false);

  const handlePaymentForm: SubmitHandler<PaymentFormInputs> = (data) => {
    
  };

  return (
    <form
      className="flex flex-col gap-4"
      autoComplete="off"  // ✅ Add this
      onSubmit={handleCheckout}
    >
      <div className="flex flex-col gap-1">
        <label htmlFor="cardHolder" className="text-xs text-gray-500 font-medium">
          Name on card
        </label>
        <input
          className="border-b border-gray-200 py-2 outline-none text-sm"
          type="text"
          id="cardHolder"
          placeholder="John Doe"
          {...register("cardHolder")}
        />
        {/* {errors.cardHolder && (
          <p className="text-xs text-red-500">{errors.cardHolder.message}</p>
        )} */}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="cardNumber" className="text-xs text-gray-500 font-medium">
          Card Number
        </label>
        <input
          className="border-b border-gray-200 py-2 outline-none text-sm"
          type="text"
          id="cardNumber"
          placeholder="123456789123"
          {...register("cardNumber")}
        />
        {/* {errors.cardNumber && (
          <p className="text-xs text-red-500">{errors.cardNumber.message}</p>
        )} */}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="expirationDate" className="text-xs text-gray-500 font-medium">
          Expiration Date
        </label>
        <input
          className="border-b border-gray-200 py-2 outline-none text-sm"
          type="text"
          id="expirationDate"
          placeholder="01/32"
          {...register("expirationDate")}
        />
        {/* {errors.expirationDate && (
          <p className="text-xs text-red-500">{errors.expirationDate.message}</p>
        )} */}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="cvv" className="text-xs text-gray-500 font-medium">
          CVV
        </label>
        <input
          className="border-b border-gray-200 py-2 outline-none text-sm"
          type="text"
          id="cvv"
          placeholder="123"
          {...register("cvv")}
        />
        {/* {errors.cvv && (
          <p className="text-xs text-red-500">{errors.cvv.message}</p>
        )} */}
      </div>
      <div className='flex items-center gap-2 mt-4'>
        <Image src="/klarna.png" alt="klarna" width={50} height={25} className="rounded-md"/>
        <Image src="/cards.png" alt="cards" width={50} height={25} className="rounded-md"/>
        <Image src="/stripe.png" alt="stripe" width={50} height={25} className="rounded-md"/>
        <Image src="/paystackLogo.png" alt="paystack" width={50} height={25} className="rounded-md"/>
      </div>
      <button
        type="submit"
        className="w-full bg-gray-800 hover:bg-gray-900 transition-all duration-300 text-white p-2 rounded-lg cursor-pointer flex items-center justify-center gap-2"
      >
        Checkout
        <ShoppingCart className="w-3 h-3" />
      </button>

       {/* Success Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-lg p-6 w-[90%] sm:w-[400px] text-center space-y-4 animate-fadeIn">
            <CheckCircle className="text-green-600 w-12 h-12 mx-auto" />
            <h2 className="text-xl font-semibold text-gray-800">
              Payment Successful!
            </h2>
            <p className="text-gray-500 text-sm">
              Your order has been placed successfully. Thank you for shopping with us!
            </p>
            <button
              onClick={closeModal}
              className="mt-4 w-full bg-gray-800 hover:bg-gray-900 text-white py-2 rounded-lg transition-all"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </form>
  );
};

export default PaymentForm;
