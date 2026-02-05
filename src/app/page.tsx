"use client";

import { useState } from "react";

export default function Page() {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input) return;

    const userMsg = "You: " + input;
    let botReply = "AI: Please contact hospital reception for details.";

    const text = input.toLowerCase();

    if (text.includes("appointment"))
      botReply = "AI: You can book an appointment using the form on this page.";
    else if (text.includes("department"))
      botReply =
        "AI: We offer Cardiology, Neurology, Orthopedics, Pediatrics, Gynecology and Emergency.";
    else if (text.includes("doctor"))
      botReply = "AI: Our expert doctors are listed in the Doctors section.";
    else if (text.includes("emergency"))
      botReply = "AI: For emergency, call 03XX-XXXXXXX immediately.";

    setMessages((prev) => [...prev, userMsg, botReply]);
    setInput("");
  };

  return (
    <div className="font-sans text-gray-800">

      {/* Emergency Strip */}
      <div className="bg-red-600 text-white text-center py-2 text-sm font-semibold">
        Emergency? Call Now: 03XX-XXXXXXX
      </div>

      {/* Right Navbar */}
      <div className="fixed right-0 top-0 h-full w-52 bg-blue-900 text-white p-6 space-y-6 hidden md:block shadow-2xl">
        <h2 className="text-2xl font-bold">Hospital</h2>
        {["Home","About","Departments","Doctors","Appointment","Gallery","Contact"].map((item)=>(
          <a key={item} href={"#"+item} className="block hover:text-yellow-300">
            {item}
          </a>
        ))}
      </div>

      <div className="md:mr-52">

        {/* HERO BANNER */}
        <section
          id="Home"
          className="h-[90vh] flex items-center justify-center text-center text-white"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1576765607924-bfa9c6f2b8a2')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="bg-black/60 p-10 rounded">
            <h1 className="text-5xl font-bold mb-4">
              24/7 Emergency & Expert Care
            </h1>
            <p className="mb-6">
              Modern facilities, expert doctors and trusted healthcare services.
            </p>
            <div className="flex justify-center gap-4">
              <button className="bg-blue-700 px-6 py-3 rounded">
                Book Appointment
              </button>
              <button className="bg-red-600 px-6 py-3 rounded">
                Emergency Call
              </button>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="About" className="py-20 text-center px-6">
          <h2 className="text-4xl font-bold mb-8">About Our Hospital</h2>
          <img
            src="https://images.unsplash.com/photo-1587351021759-3e566b6af7cc"
            className="mx-auto rounded shadow-lg mb-6"
            alt="about"
          />
          <p className="max-w-3xl mx-auto">
            We provide advanced healthcare services with modern equipment and
            highly qualified doctors to ensure the best treatment.
          </p>
        </section>

        {/* DEPARTMENTS */}
        <section id="Departments" className="py-20 bg-gray-100">
          <h2 className="text-4xl font-bold text-center mb-12">Departments</h2>
          <div className="grid md:grid-cols-3 gap-10 px-10">
            {["Cardiology","Neurology","Orthopedics","Pediatrics","Gynecology","Emergency"].map((dep)=>(
              <div key={dep} className="bg-white rounded shadow-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1538108149393-fbbd81895907"
                  className="h-40 w-full object-cover"
                  alt={dep}
                />
                <div className="p-6 text-center font-semibold">{dep}</div>
              </div>
            ))}
          </div>
        </section>

        {/* DOCTORS */}
        <section id="Doctors" className="py-20 text-center">
          <h2 className="text-4xl font-bold mb-12">Our Doctors</h2>
          <div className="grid md:grid-cols-3 gap-10 px-10">
            {[1,2,3].map((d)=>(
              <div key={d} className="bg-white rounded shadow-lg p-6">
                <img
                  src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
                  className="h-48 w-full object-cover rounded mb-4"
                  alt="doctor"
                />
                <h3 className="font-bold">Dr. John Doe</h3>
                <p>Specialist</p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="Contact" className="py-20 text-center bg-gray-100">
          <h2 className="text-4xl font-bold mb-8">Contact Us</h2>
          <p>Address: Satellite Town Sargodha</p>
          <p>Phone: 03XX-XXXXXXX</p>
          <div className="mt-6">
            <iframe
              src="https://maps.google.com/maps?q=sargodha&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-72"
            ></iframe>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-blue-900 text-white text-center py-6">
          © 2026 Hospital — Satellite Town Sargodha
        </footer>
      </div>

      {/* WhatsApp */}
      <a
        href="https://wa.me/00933010637955"
        target="_blank"
        className="fixed bottom-4 left-4 bg-green-600 text-white px-4 py-3 rounded-full shadow-lg"
      >
        WhatsApp
      </a>

      {/* AI CHAT */}
      <div className="fixed bottom-4 right-4">
        {chatOpen && (
          <div className="bg-white w-72 h-80 shadow-lg rounded p-3 flex flex-col">
            <div className="flex-1 overflow-y-auto text-sm space-y-2">
              {messages.map((msg, i) => (
                <div key={i}>{msg}</div>
              ))}
            </div>
            <div className="flex mt-2">
              <input
                className="border flex-1 p-1 text-sm"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button onClick={sendMessage} className="bg-blue-700 text-white px-2">
                Send
              </button>
            </div>
          </div>
        )}
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="bg-blue-700 text-white px-4 py-2 rounded-full shadow-lg"
        >
          AI Help
        </button>
      </div>
    </div>
  );
}
