import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

import {
    Container,
    Paper,
    Typography,
    Grid,
    Chip,
    CircularProgress,
    Alert,
    Button,
    Divider,
    Box
} from "@mui/material";

import AirplaneTicketIcon from "@mui/icons-material/AirplaneTicket";
import FlightIcon from "@mui/icons-material/Flight";
import AirlineSeatReclineNormalIcon from "@mui/icons-material/AirlineSeatReclineNormal";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

function BookingDetails() {

    const { id } = useParams();

    const [booking, setBooking] = useState(null);

    const [errorMessage, setErrorMessage] =
        useState("");

    function getBookingDetails() {

        axios
            .get(
                `http://localhost:8098/api/bookings/${id}`
            )
            .then((response) => {

                setBooking(response.data);

                setErrorMessage("");

            })
            .catch((error) => {

                if (
                    error.response &&
                    error.response.data
                ) {

                    setErrorMessage(
                        error.response.data
                    );

                } else {

                    setErrorMessage(
                        "Unable to fetch booking details"
                    );

                }

            });
    }

    useEffect(() => {

        getBookingDetails();

    }, [id]);

    if (errorMessage) {

        return (

            <Container sx={{ mt: 5 }}>

                <Alert severity="error">

                    {errorMessage}

                </Alert>

            </Container>

        );
    }

    if (!booking) {

        return (

            <Container
                sx={{
                    textAlign: "center",
                    mt: 10
                }}
            >

                <CircularProgress />

                <Typography
                    variant="h6"
                    mt={2}
                >
                    Loading Booking...
                </Typography>

            </Container>

        );
    }

    return (

        <Container maxWidth="md" sx={{ mt: 5, mb: 5 }}>

            <Paper
                elevation={6}
                sx={{
                    p: 4,
                    borderRadius: 4
                }}
            >

                <Box
                    textAlign="center"
                    mb={4}
                >

                    <AirplaneTicketIcon
                        color="primary"
                        sx={{
                            fontSize: 60
                        }}
                    />

                    <Typography
                        variant="h4"
                        fontWeight="bold"
                    >
                        Booking Confirmation
                    </Typography>

                    <Typography
                        color="text.secondary"
                    >
                        Your reservation details
                    </Typography>

                </Box>

                <Divider sx={{ mb: 4 }} />

                <Grid container spacing={3}>

                    <Grid item xs={12} md={6}>

                        <Typography
                            color="text.secondary"
                        >
                            Booking ID
                        </Typography>

                        <Typography variant="h6">

                            {booking.bookingId}

                        </Typography>

                    </Grid>

                    <Grid item xs={12} md={6}>

                        <Typography
                            color="text.secondary"
                        >
                            Reference Number
                        </Typography>

                        <Typography variant="h6">

                            <ConfirmationNumberIcon
                                fontSize="small"
                            />

                            {" "}
                            {booking.bookingReference}

                        </Typography>

                    </Grid>

                    <Grid item xs={12} md={6}>

                        <Typography
                            color="text.secondary"
                        >
                            Flight Number
                        </Typography>

                        <Typography variant="h6">

                            <FlightIcon
                                fontSize="small"
                            />

                            {" "}
                            {booking.flightNumber}

                        </Typography>

                    </Grid>

                    <Grid item xs={12} md={6}>

                        <Typography
                            color="text.secondary"
                        >
                            Seat Number
                        </Typography>

                        <Typography variant="h6">

                            <AirlineSeatReclineNormalIcon
                                fontSize="small"
                            />

                            {" "}
                            {booking.seatNumber}

                        </Typography>

                    </Grid>

                    <Grid item xs={12}>

                        <Typography
                            color="text.secondary"
                        >
                            Booking Status
                        </Typography>

                        <Chip
                            label={
                                booking.bookingStatus
                            }
                            color={
                                booking.bookingStatus ===
                                "CONFIRMED"
                                    ? "success"
                                    : "error"
                            }
                            sx={{
                                mt: 1,
                                fontSize: "1rem"
                            }}
                        />

                    </Grid>

                </Grid>

                <Box
                    textAlign="center"
                    mt={5}
                >

                    <Button
                        component={Link}
                        to="/"
                        variant="contained"
                        startIcon={
                            <ArrowBackIcon />
                        }
                    >
                        Back to Bookings
                    </Button>

                </Box>

            </Paper>

        </Container>

    );
}

export default BookingDetails;