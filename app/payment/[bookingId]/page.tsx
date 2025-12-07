"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useRouter } from "next/navigation";
import { bookingsApi, paymentsApi } from "@/lib/api";
import { formatCurrency } from "@/lib/utils/formatters";
import { toast } from "sonner";
import { Booking } from "@/types";
import { CreditCard, Wallet, Building2 } from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";

const paymentMethods = [
  { id: "credit_card", name: "Kartu Kredit/Debit", icon: CreditCard },
  { id: "e_wallet", name: "E-Wallet (GoPay, OVO, Dana)", icon: Wallet },
  { id: "bank_transfer", name: "Transfer Bank", icon: Building2 },
];

export default function PaymentPage({ params }: { params: { bookingId: string } }) {
  const router = useRouter();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadBooking = async () => {
      try {
        const data = await bookingsApi.getById(params.bookingId);
        setBooking(data);
      } catch (error) {
        toast.error("Booking tidak ditemukan");
        router.push("/");
      }
    };
    loadBooking();
  }, [params.bookingId, router]);

  const handlePayment = async () => {
    if (!paymentMethod) {
      toast.error("Pilih metode pembayaran terlebih dahulu");
      return;
    }

    setLoading(true);

    try {
      await paymentsApi.createPayment({
        bookingId: params.bookingId,
        amount: booking!.totalAmount,
        method: paymentMethod as any,
      });

      toast.success("Pembayaran berhasil diproses!");
      router.push("/payment/success");
    } catch (error) {
      toast.error("Pembayaran gagal");
      router.push("/payment/failed");
    } finally {
      setLoading(false);
    }
  };

  if (!booking) {
    return null;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-12">
        <div className="container max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Pembayaran</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Pilih Metode Pembayaran</CardTitle>
                  <CardDescription>Pilih cara pembayaran yang Anda inginkan</CardDescription>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="space-y-3">
                      {paymentMethods.map((method) => (
                        <div
                          key={method.id}
                          className="flex items-center space-x-3 rounded-lg border p-4 cursor-pointer hover:bg-accent"
                          onClick={() => setPaymentMethod(method.id)}
                        >
                          <RadioGroupItem value={method.id} id={method.id} />
                          <method.icon className="w-5 h-5 text-muted-foreground" />
                          <Label htmlFor={method.id} className="flex-1 cursor-pointer">
                            {method.name}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>Ringkasan Booking</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm">
                    <div>
                      <p className="text-muted-foreground">Studio</p>
                      <p className="font-medium">{booking.studio.name}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Tanggal</p>
                      <p className="font-medium">
                        {format(new Date(booking.date), "dd MMMM yyyy", { locale: id })}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Waktu</p>
                      <p className="font-medium">{booking.timeSlots.join(", ")}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Durasi</p>
                      <p className="font-medium">{booking.timeSlots.length} jam</p>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>{formatCurrency(booking.totalAmount)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Biaya Admin</span>
                      <span>{formatCurrency(0)}</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Total Pembayaran</span>
                    <span className="text-2xl font-bold text-primary">
                      {formatCurrency(booking.totalAmount)}
                    </span>
                  </div>

                  <Button
                    className="w-full"
                    size="lg"
                    onClick={handlePayment}
                    disabled={!paymentMethod || loading}
                  >
                    {loading ? "Processing..." : "Bayar Sekarang"}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
