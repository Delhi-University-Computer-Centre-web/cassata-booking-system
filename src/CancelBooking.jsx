import { useState } from "react";
import axios from "axios";

function CancelBooking({

    bookingId,
    getAllBookings

}) {

    const [loading, setLoading] =
        useState(false);

    const [errorMessage, setErrorMessage] =
        useState("");

    function cancelBooking() {

        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this booking?"
        );

        if (!confirmCancel) {

            return;
        }

        setLoading(true);

        setErrorMessage("");

        axios
            .delete(
                `http://localhost:8098/api/bookings/${bookingId}`
            )
            .then((response) => {

                console.log(
                    "Booking Cancelled Successfully",
                    response.data
                );

                alert(
                    "Booking Cancelled Successfully ✅"
                );

                getAllBookings();

            })
            .catch((error) => {

                console.log(
                    "Cancel Booking Error",
                    error
                );

                if (
                    error.response &&
                    error.response.data
                ) {

                    setErrorMessage(
                        error.response.data
                    );

                    alert(
                        error.response.data
                    );

                } else {

                    setErrorMessage(
                        "Unable to cancel booking"
                    );

                    alert(
                        "Unable to cancel booking"
                    );

                }

            })
            .finally(() => {

                setLoading(false);

            });
    }

    return (

        <>
            <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={cancelBooking}
                disabled={loading}
                title="Cancel Booking"
            >

                {loading ? (

                    <span
                        className="spinner-border spinner-border-sm"
                        role="status"
                        aria-hidden="true"
                    ></span>

                ) : (

                    <>
                        <i className="bi bi-trash-fill"></i>
                    </>

                )}

            </button>

            {errorMessage && (

                <small className="text-danger d-block mt-1">

                    {errorMessage}

                </small>

            )}

        </>
    );
}

export default CancelBooking;