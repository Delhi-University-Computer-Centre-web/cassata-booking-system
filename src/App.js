import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import BookingList from "./BookingList";
import BookingForm from "./BookingForm";
import BookingDetails from "./BookingDetails";

function App() {

    return (

        <BrowserRouter>

            <div className="app-container">

                <Navbar />

                <main>

                    <Routes>

                        <Route
                            path="/"
                            element={<BookingList />}
                        />

                        <Route
                            path="/create-booking"
                            element={<BookingForm />}
                        />

                        <Route
                            path="/bookings/:id"
                            element={<BookingDetails />}
                        />

                    </Routes>

                </main>

            </div>

        </BrowserRouter>

    );
}

export default App;