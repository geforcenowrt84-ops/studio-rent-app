"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Separator } from "@/components/ui/separator";
import { useRouter } from "next/navigation";
import { useAuthStore, useBookingStore } from "@/lib/store";
import { studiosApi, bookingsApi } from "@/lib/api";
import { formatCurrency } from "@/lib/utils/formatters";
import { toast } from "sonner";
import { Studio } from "@/types";
import { Clock, Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";

export default function BookingPage({ params }: { params: { studioId: string } }) {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const setCurrentBooking = useBookingStore((state) => state.setCurrentBooking);
  
  const [studio, setStudio] = useState<Studio | null>(null);
  const [date, setDate] = useState<Date>();
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadStudio = async () => {
      try {
        const data = await studiosApi.getById(params.studioId);
        setStudio(data);
      } catch (error) {
        toast.error("Studio tidak ditemukan");
        router.push("/studios");
      }
    };
    loadStudio();
  }, [params.studioId, router]);

  useEffect(() => {
    if (date && studio) {
      const loadAvailability = async () => {
        try {
          const availability = await studiosApi.getAvailability(
            params.studioId,
            format(date, "yyyy-MM-dd")
          );
          const available = availability.timeSlots
            .filter((slot) => slot.available)
            .map((slot) => slot.time);
          setAvailableSlots(available);
        } catch (error) {
          toast.error("Gagal memuat ketersediaan");
        }
      };
      loadAvailability();
    }
  }, [date, studio, params.studioId]);

  const toggleSlot = (slot: string) => {
    setSelectedSlots((prev) =>
      prev.includes(slot) ? prev.filter((s) => s !== slot) : [...prev, slot]
    );
  };

  const calculateTotal = () => {
    if (!studio) return 0;
    return selectedSlots.length * studio.pricePerHour;
  };

  const handleBooking = async () => {
    if (!user) {
      toast.error("Silakan login terlebih dahulu");
      router.push("/login");
      return;
    }

    if (!date || selectedSlots.length === 0) {
      toast.error("Pilih tanggal dan waktu terlebih dahulu");
      return;
    }

    setLoading(true);

    try {
      const booking = await bookingsApi.create({
        studioId: params.studioId,
        date: format(date, "yyyy-MM-dd"),
        timeSlots: selectedSlots,
        totalAmount: calculateTotal(),
      });

      setCurrentBooking(booking);
      toast.success("Booking berhasil dibuat!");
      router.push(`/payment/${booking.id}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Booking gagal");
    } finally {
      setLoading(false);
    }
  };

  if (!studio) {
    return null;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-12">
        <div className="container max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Booking Studio</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Pilih Tanggal</CardTitle>
                  <CardDescription>Pilih tanggal booking Anda</CardDescription>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(date) => date < new Date()}
                    className="rounded-md border"
                    locale={id}
                  />
                </CardContent>
              </Card>

              {date && (
                <Card>
                  <CardHeader>
                    <CardTitle>Pilih Waktu</CardTitle>
                    <CardDescription>
                      Pilih slot waktu yang tersedia untuk {format(date, "dd MMMM yyyy", { locale: id })}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {availableSlots.map((slot) => (
                        <Button
                          key={slot}
                          variant={selectedSlots.includes(slot) ? "default" : "outline"}
                          onClick={() => toggleSlot(slot)}
                          className="w-full"
                        >
                          {slot}
                        </Button>
                      ))}
                    </div>
                    {availableSlots.length === 0 && (
                      <p className="text-center text-muted-foreground py-8">
                        Tidak ada slot tersedia untuk tanggal ini
                      </p>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-20">
                <CardHeader>
                  <CardTitle>{studio.name}</CardTitle>
                  <CardDescription>{studio.location.city}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    {date && (
                      <div className="flex items-center gap-2 text-sm">
                        <CalendarIcon className="w-4 h-4 text-muted-foreground" />
                        <span>{format(date, "dd MMMM yyyy", { locale: id })}</span>
                      </div>
                    )}
                    {selectedSlots.length > 0 && (
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span>{selectedSlots.length} jam</span>
                      </div>
                    )}
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Harga per jam</span>
                      <span className="font-medium">{formatCurrency(studio.pricePerHour)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Durasi</span>
                      <span className="font-medium">{selectedSlots.length} jam</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Total</span>
                    <span className="text-2xl font-bold text-primary">
                      {formatCurrency(calculateTotal())}
                    </span>
                  </div>

                  <Button
                    className="w-full"
                    size="lg"
                    onClick={handleBooking}
                    disabled={!date || selectedSlots.length === 0 || loading}
                  >
                    {loading ? "Processing..." : "Lanjut ke Pembayaran"}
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
