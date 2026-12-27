
import { useState } from "react";
import "./App.css";

function App() {
  const [destination, setDestination] = useState("");
  const [selectedTransport, setSelectedTransport] = useState("");
  const [page, setPage] = useState("home");
  const [selectedHotel, setSelectedHotel] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("2 Travellers");
  const [message, setMessage] = useState("");
  const [selectedStop, setSelectedStop] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
  {
    sender: "bot",
    text: "Hi there! 👋 I'm your TravelMate AI Concierge. Ask me anything about your trip to Mysuru!"
  }
]);

  function handleSearch(e) {
    e.preventDefault();

    if (!destination.trim()) {
      setMessage("Please enter your destination to continue.");
      return;
    }

    setMessage(
      `Great! Let's plan your trip to ${destination}. Search results will be available soon!`
    );
  }


if (page === "concierge") {
  function getReply(message) {
    const text = message.toLowerCase();

    if (text.includes("hotel") || text.includes("stay")) {
      return "For your Mysuru trip, TravelMate has three sample stays: The Green Valley Resort (₹3,499), Royal Orchid Metropole (₹4,299), and Lake View Residency (₹2,199). These are demonstration prices, not live offers.";
    }

    if (text.includes("bus") || text.includes("train") || text.includes("cab") || text.includes("transport")) {
      return "You can compare three sample transport options from Bengaluru to Mysuru: KSRTC Airavat Bus (₹450), Shatabdi Express (₹650), and a Private AC Cab (₹2,500). These fares and schedules are illustrative.";
    }

    if (text.includes("pit stop") || text.includes("restroom") || text.includes("washroom") || text.includes("food")) {
      return "TravelMate's sample pit stop recommendations include Highway Treat Café, Green Fuel Station and Highway Rest Point. You can explore their listed facilities and demonstration hygiene ratings in the Pit Stops section.";
    }

    if (text.includes("budget") || text.includes("cheap") || text.includes("cost") || text.includes("price")) {
      return "Here's a sample budget for one traveller: transport by bus ₹450, budget hotel ₹2,199 per night, plus food and other expenses. Your actual trip cost will depend on dates, availability and personal choices.";
    }

    if (text.includes("mysuru") || text.includes("mysore") || text.includes("destination")) {
      return "Mysuru is a great sample destination for TravelMate! You can explore accommodation, compare bus, train and cab options, and discover useful pit stops along the Bengaluru–Mysuru route.";
    }

    if (text.includes("hello") || text.includes("hi") || text.includes("hey")) {
      return "Hello! 😊 Where would you like to travel? I can help you explore hotels, transport, budgets and pit stops.";
    }

    return "I'd be happy to help with your travel planning! You can ask me about hotels, transport options, trip budgets, Mysuru or pit stops. 😊";
  }

  function sendMessage(e) {
    e.preventDefault();

    if (!chatInput.trim()) return;

    const userMessage = chatInput.trim();
    const reply = getReply(userMessage);

    setChatMessages((previous) => [
      ...previous,
      { sender: "user", text: userMessage },
      { sender: "bot", text: reply }
    ]);

    setChatInput("");
  }

  return (
    <div className="app">
      <nav className="navbar">
        <a className="logo" href="#" onClick={() => setPage("home")}>
          Travel<span>Mate.</span>
        </a>

        <div className="nav-links">
          <a href="#" onClick={() => setPage("hotels")}>Hotels</a>
          <a href="#" onClick={() => setPage("transport")}>Transport</a>
          <a href="#" onClick={() => setPage("stops")}>Pit Stops</a>
          <a href="#" onClick={() => setPage("concierge")}>AI Concierge</a>
        </div>

        <button className="nav-button" onClick={() => setPage("home")}>
          Home
        </button>
      </nav>

      <main className="concierge-page">
        <div className="concierge-heading">
          <p className="eyebrow">YOUR PERSONAL TRAVEL ASSISTANT</p>
          <h1>Meet your <span>AI Concierge.</span></h1>
          <p>Have questions? Let's make your journey easier.</p>
        </div>

        <div className="chat-container">
          <div className="chat-header">
            <div className="chat-avatar">✧</div>
            <div>
              <h3>TravelMate Assistant</h3>
              <p><span className="online-dot"></span> Available to help</p>
            </div>
          </div>

          <div className="chat-messages">
            {chatMessages.map((message, index) => (
              <div
                key={index}
                className={`chat-row ${message.sender === "user" ? "user-row" : ""}`}
              >
                {message.sender === "bot" && (
                  <div className="bot-avatar">✧</div>
                )}

                <div className={`chat-bubble ${message.sender}`}>
                  {message.text}
                </div>
              </div>
            ))}
          </div>

          <div className="suggestion-area">
            <p>TRY ASKING</p>
            <div className="suggestion-buttons">
              <button onClick={() => setChatInput("Suggest a hotel in Mysuru")}>
                🏨 Hotels
              </button>
              <button onClick={() => setChatInput("Compare bus and train options")}>
                🚆 Transport
              </button>
              <button onClick={() => setChatInput("Help me plan my budget")}>
                ₹ Budget
              </button>
              <button onClick={() => setChatInput("Where can I find pit stops?")}>
                ☕ Pit Stops
              </button>
            </div>
          </div>

          <form className="chat-input-area" onSubmit={sendMessage}>
            <input
              type="text"
              placeholder="Ask me anything about your journey..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
            />
            <button type="submit">Send ↑</button>
          </form>

          <p className="chat-disclaimer">
            AI Concierge demonstration using predefined sample responses.
            It is not connected to a live AI service.
          </p>
        </div>
      </main>
    </div>
  );
}

if (page === "stops") {
  const stops = [
    {
      name: "Highway Treat Café",
      type: "Food & Refreshments",
      icon: "☕",
      rating: "4.7",
      hygiene: "Excellent",
      distance: "35 km from Bengaluru",
      facilities: "Clean washrooms · Parking · Restaurant",
      description: "A comfortable place to enjoy a meal and refresh."
    },
    {
      name: "Green Fuel Station",
      type: "Fuel Station",
      icon: "⛽",
      rating: "4.5",
      hygiene: "Very Good",
      distance: "62 km from Bengaluru",
      facilities: "Fuel · Restrooms · Convenience store",
      description: "A convenient stop for fuel and basic travel needs."
    },
    {
      name: "Highway Rest Point",
      type: "Restroom & Rest Area",
      icon: "🚻",
      rating: "4.6",
      hygiene: "Excellent",
      distance: "91 km from Bengaluru",
      facilities: "Washrooms · Drinking water · Parking",
      description: "Take a break and freshen up before continuing."
    }
  ];

  return (
    <div className="app">
      <nav className="navbar">
        <a className="logo" href="#" onClick={() => setPage("home")}>
          Travel<span>Mate.</span>
        </a>

        <div className="nav-links">
          <a href="#" onClick={() => setPage("hotels")}>Hotels</a>
          <a href="#" onClick={() => setPage("transport")}>Transport</a>
          <a href="#" onClick={() => setPage("stops")}>Pit Stops</a>
          <a href="#" onClick={() => setPage("home")}>AI Concierge</a>
        </div>

        <button className="nav-button" onClick={() => setPage("home")}>
          Home
        </button>
      </nav>

      <main className="stops-page">
        <div className="stops-heading">
          <p className="eyebrow">MAKE EVERY STOP COUNT</p>
          <h1>Good journeys need <span>good stops.</span></h1>
          <p>Discover convenient places to eat, refuel and refresh along your route.</p>
        </div>

        <div className="stops-route">
          <div>
            <label>YOUR ROUTE</label>
            <h3>Bengaluru → Mysuru</h3>
          </div>
          <div>
            <label>ROUTE DISTANCE</label>
            <h3>Approx. 145 km</h3>
          </div>
          <div>
            <label>RECOMMENDED STOPS</label>
            <h3>3 places</h3>
          </div>
        </div>

        <div className="stops-intro">
          <div>
            <h2>Stops along your journey</h2>
            <p>Find useful facilities before you hit the road.</p>
          </div>
          <span>3 recommendations</span>
        </div>

        <div className="stops-grid">
          {stops.map((stop) => (
            <article className="stop-card" key={stop.name}>
              <div className="stop-icon">{stop.icon}</div>

              <span className="stop-type">{stop.type}</span>
              <h3>{stop.name}</h3>
              <p className="stop-distance">⌖ {stop.distance}</p>

              <p className="stop-description">{stop.description}</p>

              <div className="stop-rating">
                <span>★ {stop.rating} / 5</span>
                <span>✓ {stop.hygiene} hygiene</span>
              </div>

              <div className="stop-facilities">
                <strong>Available facilities</strong>
                <p>{stop.facilities}</p>
              </div>

              <button
                className="stop-button"
                onClick={() => setSelectedStop(stop.name)}
              >
                {selectedStop === stop.name ? "Selected ✓" : "Choose this stop →"}
              </button>

              {selectedStop === stop.name && (
                <p className="stop-confirmation">
                  {stop.name} added to your planned stops!
                </p>
              )}
            </article>
          ))}
        </div>

        <p className="stops-disclaimer">
          Demonstration locations and ratings. Not verified live facilities or hygiene inspections.
        </p>
      </main>
    </div>
  );
}
 
if (page === "transport") {
  const options = [
    {
      type: "Bus",
      name: "KSRTC Airavat Bus",
      icon: "🚌",
      duration: "3 hrs 30 mins",
      departure: "08:00 AM",
      arrival: "11:30 AM",
      price: "₹450",
      rating: "4.5",
      description: "Comfortable air-conditioned bus with reclining seats."
    },
    {
      type: "Train",
      name: "Shatabdi Express",
      icon: "🚆",
      duration: "2 hrs",
      departure: "06:00 AM",
      arrival: "08:00 AM",
      price: "₹650",
      rating: "4.7",
      description: "A convenient and comfortable train journey."
    },
    {
      type: "Cab",
      name: "Private AC Cab",
      icon: "🚗",
      duration: "3 hrs",
      departure: "Flexible",
      arrival: "Flexible",
      price: "₹2,500",
      rating: "4.8",
      description: "Private door-to-door travel at your convenience."
    }
  ];

  return (
    <div className="app">
      <nav className="navbar">
        <a className="logo" href="#" onClick={() => setPage("home")}>
          Travel<span>Mate.</span>
        </a>

        <div className="nav-links">
          <a href="#" onClick={() => setPage("hotels")}>Hotels</a>
          <a href="#" onClick={() => setPage("transport")}>Transport</a>
          <a href="#" onClick={() => setPage("home")}>Pit Stops</a>
          <a href="#" onClick={() => setPage("home")}>AI Concierge</a>
        </div>

        <button className="nav-button" onClick={() => setPage("home")}>
          Home
        </button>
      </nav>

      <main className="transport-page">
        <div className="transport-heading">
          <p className="eyebrow">GET THERE YOUR WAY</p>
          <h1>Every journey, <span>your choice.</span></h1>
          <p>Compare travel options and find the right balance of comfort, time and price.</p>
        </div>

        <div className="route-card">
          <div>
            <label>FROM</label>
            <h3>Bengaluru</h3>
          </div>

          <div className="route-arrow">→</div>

          <div>
            <label>TO</label>
            <h3>Mysuru</h3>
          </div>

          <div>
            <label>JOURNEY</label>
            <h3>Approx. 145 km</h3>
          </div>

          <button onClick={() => setSelectedTransport("")}>
            Compare options →
          </button>
        </div>

        <div className="transport-results-heading">
          <div>
            <h2>Available travel options</h2>
            <p>Choose the journey that works best for you.</p>
          </div>
          <span>3 options</span>
        </div>

        <div className="transport-list">
          {options.map((option) => (
            <article className="transport-card" key={option.type}>
              <div className="transport-icon">{option.icon}</div>

              <div className="transport-details">
                <span className="transport-type">{option.type}</span>
                <h3>{option.name}</h3>
                <p>{option.description}</p>

                <div className="transport-meta">
                  <span>★ {option.rating}</span>
                  <span>◷ {option.duration}</span>
                </div>
              </div>

              <div className="transport-timing">
                <strong>{option.departure}</strong>
                <span>Departure</span>
                <div className="timing-line">────────→</div>
                <strong>{option.arrival}</strong>
                <span>Arrival</span>
              </div>

              <div className="transport-price">
                <strong>{option.price}</strong>
                <small>{option.type === "Cab" ? "per cab" : "per person"}</small>

                <button
                  onClick={() => setSelectedTransport(option.type)}
                >
                  Select
                </button>
              </div>

              {selectedTransport === option.type && (
                <p className="transport-selected">
                  ✓ {option.name} selected!
                </p>
              )}
            </article>
          ))}
        </div>

        <p className="transport-demo-note">
          Demonstration journey and illustrative fares only.
          These are not live schedules, availability or booking prices.
        </p>
      </main>
    </div>
  );
}
 
if (page === "hotels") {
  const hotels = [
    {
      name: "The Green Valley Resort",
      location: "Mysuru, Karnataka",
      rating: "4.8",
      price: "₹3,499",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
      description: "A peaceful resort surrounded by greenery."
    },
    {
      name: "Royal Orchid Metropole",
      location: "Mysuru, Karnataka",
      rating: "4.6",
      price: "₹4,299",
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
      description: "Heritage-style luxury with modern comfort."
    },
    {
      name: "Lake View Residency",
      location: "Mysuru, Karnataka",
      rating: "4.4",
      price: "₹2,199",
      image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800",
      description: "Comfortable rooms at an affordable price."
    }
  ];

  return (
    <div className="app">
      <nav className="navbar">
        <a className="logo" href="#" onClick={() => setPage("home")}>
          Travel<span>Mate.</span>
        </a>
        <div className="nav-links">
          <a href="#" onClick={() => setPage("hotels")}>Hotels</a>
          <a href="#" onClick={() => setPage("transport")}>Transport</a>
          <a href="#" onClick={() => setPage("home")}>Pit Stops</a>
          <a href="#" onClick={() => setPage("home")}>AI Concierge</a>
        </div>
        <button className="nav-button" onClick={() => setPage("home")}>
          Home
        </button>
      </nav>

      <main className="hotels-page">
        <div className="hotels-heading">
          <p className="eyebrow">FIND YOUR PERFECT STAY</p>
          <h1>Stay somewhere <span>wonderful.</span></h1>
          <p>Discover comfortable stays that match your style and budget.</p>
        </div>

        <div className="hotel-search">
          <div>
            <label>DESTINATION</label>
            <strong>Mysuru, Karnataka</strong>
          </div>
          <div>
            <label>CHECK-IN</label>
            <strong>Choose your date</strong>
          </div>
          <div>
            <label>GUESTS</label>
            <strong>2 Guests</strong>
          </div>
          <button onClick={() => setSelectedHotel("")}>Search stays →</button>
        </div>

        <div className="results-heading">
          <div>
            <h2>Recommended stays</h2>
            <p>Handpicked options for your next journey.</p>
          </div>
          <span>3 properties</span>
        </div>

        <div className="hotel-grid">
          {hotels.map((hotel) => (
            <article className="hotel-card" key={hotel.name}>
              <img src={hotel.image} alt={hotel.name} />
              <div className="hotel-info">
                <div className="hotel-rating">★ {hotel.rating} / 5</div>
                <h3>{hotel.name}</h3>
                <p className="hotel-location">⌖ {hotel.location}</p>
                <p className="hotel-description">{hotel.description}</p>
                <div className="hotel-bottom">
                  <div>
                    <strong>{hotel.price}</strong>
                    <small> / night</small>
                  </div>
                  <button onClick={() => setSelectedHotel(hotel.name)}>
                    Select stay
                  </button>
                </div>
                {selectedHotel === hotel.name && (
                  <p className="selected-message">
                    ✓ {hotel.name} selected!
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="demo-note">
          Demo listings and illustrative prices. Not live booking inventory.
        </p>
      </main>
    </div>
  );
}

  return (
    <div className="app">
      <nav className="navbar">
        <a className="logo" href="#">
          Travel<span>Mate.</span>
        </a>

        <div className="nav-links">
          <a href="#" onClick={() => setPage("hotels")}>Hotels</a>
          <a href="#" onClick={() => setPage("transport")}>Transport</a>
          <a href="#" onClick={() => setPage("stops")}>Pit Stops</a>
          <a href="#" onClick={() => setPage("concierge")}>AI Concierge</a>
        </div>

        <button className="nav-button">Get Started</button>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              YOUR JOURNEY, SIMPLIFIED
            </div>

            <h1>
              Travel smarter.
              <br />
              <span>Explore better.</span>
            </h1>

            <p className="hero-description">
              Your all-in-one travel companion. Discover stays,
              compare transport, find trusted pit stops and plan
              every journey with confidence.
            </p>

            <form className="search-card" onSubmit={handleSearch}>
              <div className="search-field">
                <label>WHERE TO?</label>
                <input
                  type="text"
                  placeholder="Enter your destination"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                />
              </div>

              <div className="search-field">
                <label>TRAVEL DATE</label>
                <input
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                />
              </div>

              <div className="search-field">
                <label>TRAVELLERS</label>
                <select
                  value={travellers}
                  onChange={(e) => setTravellers(e.target.value)}
                >
                  <option>1 Traveller</option>
                  <option>2 Travellers</option>
                  <option>3 Travellers</option>
                  <option>4 Travellers</option>
                  <option>5+ Travellers</option>
                </select>
              </div>

              <button className="search-button" type="submit">
                Explore →
              </button>
            </form>

            {message && <p className="search-message">{message}</p>}

            <div className="trust-note">
              <span>✓</span> Transparent pricing
              <span>✓</span> Trusted recommendations
              <span>✓</span> One simple platform
            </div>
          </div>

          <div className="hero-visual">
            <div className="image-placeholder">
              <div className="visual-overlay">
                <span>YOUR NEXT ADVENTURE</span>
                <h2>Discover somewhere wonderful.</h2>
              </div>
            </div>
            <div className="floating-card">
              <span className="floating-icon">✦</span>
              <div>
                <strong>Your trip, organised.</strong>
                <p>Everything you need in one place.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="features">
          <div className="section-heading">
            <p>TRAVEL WITHOUT THE HASSLE</p>
            <h2>Everything your journey needs.</h2>
          </div>

          <div className="feature-grid">
            <article className="feature-card" id="hotels">
              <div className="feature-icon">⌂</div>
              <h3>Find your stay</h3>
              <p>
                Explore accommodation options that suit your
                comfort and budget.
              </p>
              <a href="#hotels">Explore hotels →</a>
            </article>

            <article className="feature-card" id="transport">
              <div className="feature-icon">↗</div>
              <h3>Travel your way</h3>
              <p>
                Compare transport options and choose what works
                best for your journey.
              </p>
              <a href="#transport">Explore transport →</a>
            </article>

            <article className="feature-card" id="stops">
              <div className="feature-icon">◎</div>
              <h3>Discover pit stops</h3>
              <p>
                Find useful stops along your route, from food
                breaks to restrooms.
              </p>
              <a href="#stops">Explore pit stops →</a>
            </article>

            <article className="feature-card" id="concierge">
              <div className="feature-icon">✧</div>
              <h3>AI travel companion</h3>
              <p>
                Get helpful travel suggestions and answers
                throughout your trip.
              </p>
              <a href="#concierge">Meet your concierge →</a>
            </article>
          </div>
        </section>
      </main>

      <footer>
        <a className="logo" href="#">
          Travel<span>Mate.</span>
        </a>
        <p>Making every journey a little easier.</p>
        <small>© 2026 TravelMate. Student project prototype.</small>
      </footer>
    </div>
  );
}

export default App;
