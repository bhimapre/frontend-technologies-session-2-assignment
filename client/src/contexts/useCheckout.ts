import { useEffect, useMemo, useRef, useState } from "react";

type Coupon = {
    name: string,
    code: number,
    discount: number,
};

const COUPONS: Coupon[] = [
    { name: "Flat $10 OFF", code: 1010100101, discount: 10 },
    { name: "Flat $5 OFF", code: 50505, discount: 5 },
]

export function useCheckout(totalPrice: number) {
    const [timeLeft, setTimeLeft] = useState(5 * 60);

    useEffect(() => {
        setTimeLeft(5 * 60);

        const interval = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(interval);
                    return 0;
                }
                return prev - 1;
            })
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const [showCouponInput, setShowCouponInput] = useState(false);
    const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null);
    const [couponValue, setCouponValue] = useState("");
    const [couponApplied, setCouponApplied] = useState(false);
    const couponInputRef = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
        const data = {
            showCouponInput,
            selectedCoupon,
            couponValue,
            couponApplied
        };
        localStorage.setItem("checkoutCoupon", JSON.stringify(data));
    }, [showCouponInput, selectedCoupon, couponApplied, couponValue]);

    useEffect(() => {
        const saved = localStorage.getItem("checkoutCoupon");
        if (!saved) return;

        const parsed = JSON.parse(saved);
        setShowCouponInput(parsed.showCouponInput ?? false);
        setSelectedCoupon(parsed.selectedCoupon ?? null);
        setCouponValue(parsed.couponValue ?? "");
        setCouponApplied(parsed.couponApplied ?? false);
    }, []);

    const discountAmount = useMemo(() => {
        if (!couponApplied) return 0;
        if (!selectedCoupon) return 0;
        return selectedCoupon.discount;
    }, [couponApplied, selectedCoupon]);

    const finalPrice = useMemo(() => {
        const result = totalPrice - discountAmount;
        return result < 0 ? 0 : result;
    }, [totalPrice, discountAmount]);

    const savedAmount = useMemo(() => {
        if (!couponApplied) return 0;
        return totalPrice - finalPrice;
    }, [couponApplied, totalPrice, finalPrice]);

    const selectCoupon = (coupon: Coupon) => {
        setSelectedCoupon(coupon);
        setShowCouponInput(true);
        setCouponApplied(false);
        setCouponValue("");

        setTimeout(() => {
            couponInputRef.current?.focus();
        }, 0)
    }

    const applyCoupon = () => {
        if (!selectedCoupon) return;

        const entered = Number(couponValue.trim());

        if (entered === selectedCoupon.code) {
            setCouponApplied(true);
        }
        else {
            setCouponApplied(false);
            alert("Invalid coupon code!");
        }
    };

    const removeCoupon = () => {
        setCouponApplied(false);
        setSelectedCoupon(null); 
        setCouponValue("");
        setShowCouponInput(false);
        localStorage.removeItem("checkoutCoupon");
    };

    return { timeLeft, coupons: COUPONS, showCouponInput, selectCoupon, couponValue, couponApplied, couponInputRef, discountAmount, finalPrice, setCouponValue, savedAmount, setCouponApplied, selectedCoupon, applyCoupon, removeCoupon }
}