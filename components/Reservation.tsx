"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function Reservation() {
  const { t, locale } = useLanguage();
  return (
    <main className="my-8 mx-4 sm-custom:my-20 sm-custom:mx-16 sm-custom:ml-[100px] lg-custom:my-24 lg-custom:mx-24 lg-custom:ml-[150px] max-w-5xl">
      <section>
        <h2 className="text-4xl md:text-5xl font-light text-white text-center mb-16 pb-4 border-b border-white/20">
          {t.reservation.title}
        </h2>

        <table className="ta1 w-full max-w-4xl mx-auto border-t border-white/30 mb-12">
          <caption className="font-bold px-4 py-1 bg-black/70 text-white mb-4 rounded-md text-center">
            {t.reservation.formTitle}
          </caption>
          <tbody>
            <tr className="border-b border-white/30">
              <th className="w-[38.2%] md:w-[35%] p-5 text-left break-all text-white">{t.reservation.name}※</th>
              <td className="p-5">
                <input
                  type="text"
                  name={t.reservation.name}
                  size={30}
                  className="w-[95%] block text-base text-black"
                />
              </td>
            </tr>
            <tr className="border-b border-white/30">
              <th className="w-[38.2%] md:w-[35%] p-5 text-left break-all text-white">
                {t.reservation.phone}※
              </th>
              <td className="p-5">
                <input
                  type="tel"
                  name={t.reservation.phone}
                  size={30}
                  className="w-[95%] block text-base text-black"
                />
              </td>
            </tr>
            <tr className="border-b border-white/30">
              <th className="w-[38.2%] md:w-[35%] p-5 text-left break-all text-white">
                {t.reservation.email}
              </th>
              <td className="p-5">
                <input
                  type="email"
                  name={t.reservation.email}
                  size={30}
                  className="w-[95%] block text-base text-black"
                />
              </td>
            </tr>
            <tr className="border-b border-white/30">
              <th className="w-[38.2%] md:w-[35%] p-5 text-left break-all text-white">
                {t.reservation.datetime}※
              </th>
              <td className="p-5">
                <div className="flex flex-col md:flex-row gap-2">
                  <input
                    type="date"
                    name="date"
                    className="w-full md:w-[48%] block text-base text-black"
                    required
                  />
                  <select
                    name="time"
                    className="w-full md:w-[48%] block text-base text-black"
                    required
                  >
                    <option value="">{locale === 'ja' ? '時間を選択' : 'Select Time'}</option>
                    {Array.from({ length: 20 }, (_, i) => {
                      const hour = 10 + Math.floor(i / 2);
                      const minute = i % 2 === 0 ? '00' : '30';
                      const time = `${hour.toString().padStart(2, '0')}:${minute}`;
                      return (
                        <option key={time} value={time}>
                          {time}
                        </option>
                      );
                    })}
                  </select>
                </div>
              </td>
            </tr>
            <tr className="border-b border-white/30">
              <th className="w-[38.2%] md:w-[35%] p-5 text-left break-all text-white">
                {t.reservation.menu}
              </th>
              <td className="p-5">
                <select name={t.reservation.menu} className="w-[95%] block text-base text-black">
                  <option value="">{t.reservation.selectMenu}</option>
                  <option value="cut">{t.reservation.menuOptions.cut}</option>
                  <option value="color">{t.reservation.menuOptions.color}</option>
                  <option value="perm">{t.reservation.menuOptions.perm}</option>
                  <option value="treatment">{t.reservation.menuOptions.treatment}</option>
                  <option value="cut-color">{t.reservation.menuOptions.cutColor}</option>
                </select>
              </td>
            </tr>
            <tr className="border-b border-white/30">
              <th className="w-[38.2%] md:w-[35%] p-5 text-left break-all text-white">
                {t.reservation.request}
              </th>
              <td className="p-5">
                <textarea
                  name={t.reservation.request}
                  cols={30}
                  rows={5}
                  className="w-[95%] block text-base text-black"
                  placeholder={t.reservation.requestPlaceholder}
                ></textarea>
              </td>
            </tr>
          </tbody>
        </table>

        <div className="text-center mb-12">
          <input type="submit" className="btn" value={t.reservation.submit} />
        </div>

        <div className="box1 max-w-4xl mx-auto">
          <h3 className="font-jost tracking-wider mb-4 text-white">{t.reservation.accessInfo}</h3>
          <table className="ta1 w-full border-t border-white/30 mb-4">
            <tbody>
              <tr className="border-b border-white/30">
              <th className="w-[38.2%] md:w-[35%] p-5 text-left break-all text-white">{t.services.hours}</th>
              <td className="p-5 break-all text-white">{t.services.hoursValue}</td>
            </tr>
            <tr className="border-b border-white/30">
              <th className="w-[38.2%] md:w-[35%] p-5 text-left break-all text-white">{t.services.closed}</th>
              <td className="p-5 break-all text-white">{t.services.closedValue}</td>
            </tr>
            <tr className="border-b border-white/30">
              <th className="w-[38.2%] md:w-[35%] p-5 text-left break-all text-white">{t.services.phone}</th>
              <td className="p-5 break-all text-white">{t.services.phoneValue}</td>
            </tr>
            <tr className="border-b border-white/30">
              <th className="w-[38.2%] md:w-[35%] p-5 text-left break-all text-white">{t.services.address}</th>
              <td className="p-5 break-all text-white">{t.services.addressValue}</td>
              </tr>
            </tbody>
          </table>
          <div className="w-full h-96 rounded-xl overflow-hidden mt-6">
            <iframe
              src={locale === 'ja' 
                ? "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.2879255097214!2d139.70273831525893!3d35.67147698019603!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188cdd0db8c5e5%3A0x2c8a5c8c8f8f8f8f!2z5p2x5Lqs6YO95riL6LC35Yy655We5a6u5YmN!5e0!3m2!1sja!2sjp!4v1234567890123"
                : "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.184133894899!2d-73.99630868459368!3d40.74076684379132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2s123%20Fifth%20Ave%2C%20New%20York%2C%20NY%2010001!5e0!3m2!1sen!2sus!4v1234567890123"
              }
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

