const instaImages = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCrGAXJ9PBbKLj9LA0NjpR4WE-qODGSG6dOGNsdJ3d_5o_B68IdPgu8v63BdPkjvme-pkHhE-qUyUyAug3j-k5m2i-n3Hnsxfu9ZMPapeLQOoybppAp3Yny7uiA3wvGtwqCm691wkIpBhuJ2pB42mbHEoz0zewSB93TeGt95vzvj_I2A_8AXMjps8se8qMXNk5Y_l4niE1MfxlxYwfc209n9_hqcnUuAeFGEo0gJV5SN3xh-klxHK8sgd6nvFhH-BIWB146M4lC7uw",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDYCJgbxm1N4hLnlzATUb1S_FoUTIibxlMSP6JIchsYW5JsrZCHGr_Dggb9YnZaiIykr7XD4tqzge80FS5PeXZlrbmXDQ-6rZghqA3f38OrfrAWuj2b-GbycxBFRo72cOPPVLUlWbk8lOOKQ7ic2fnoKj3uf6mhmjHeh-VTbnC0Tzx8m5PrIguOWH2Ims6tzg-B00f6njZXgLPC42_M5vyfePLGMwSb5rVcB82YTHNO0TnolIJIGa4Io2KqDH51j2LmJBYt6bLgqs4",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuC8EQO_XfrUCSZt-ZF4uZIQAMfdKu5JoFRe2kRitDt4wUfoNf2TQYUmuJ-zxUAve8psOqxSf8AKKV03xc-90g0s5js4i5_ioTRI_eIMk6i-H2HvwhqkNy5FGa-_qhOC6-ytc8oY3PUmTVA6vefGq3ConteJoiRT1oGbPlJlrD7YXPQ8x_rWy3kaRfN1NEWr2GWRdnQIBNOcVFppHZGSbGH17Ypls1kNxcmTjZKb-wdBsSKOOW1qT0ZXIWnseHnjxv609p7DYx74Cuk",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCYNLsF4ijTPC0j7Q5DWs5PNUrxEaN9r60qCaKaC6LHCU3UxzWvqVCGJKCGMJ8SKtwxclUcds_H0ERV5sJhL3tRKM7b6LT-Kp-GxX_gvsj1zf-YMPwhNm6eJaYhaWxo1M3V2m9s5N4hwPH2Mn6yNEXP7cix_v1rlQPZUuhW2GBlpP8uOIMv0qjSmg125mGkKyiYKfCE3LAYHYQhDT50nFTaMAGadCIKZp-czKIiY7baDbX-Rut2jU2c8Vt-j_v0Hg4VcZRW0mIjuOE"
];

export default function Instagram() {
  return (
    <section className="py-section-gap px-gutter max-w-container-max mx-auto text-center">
      <h2 className="text-4xl md:text-5xl mb-4">Cosmic Feed</h2>
      <p className="text-on-surface-variant font-sans mb-12">Follow @Astroverse for daily celestial insights and energy tips</p>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {instaImages.map((img, i) => (
          <div key={i} className="aspect-square overflow-hidden rounded-lg">
            <img 
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" 
              src={img} 
              alt={`Instagram post ${i + 1}`}
              referrerPolicy="no-referrer"
            />
          </div>
        ))}
      </div>

      <button className="border border-primary text-primary px-8 py-3 rounded-full font-sans text-xs font-bold uppercase tracking-widest hover:bg-primary/10 transition-all">
        View More on Instagram
      </button>
    </section>
  );
}
