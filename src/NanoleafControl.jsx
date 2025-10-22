import React, { useState, useEffect } from "react";

const NanoleafControl = () => {
	const [isOn, setIsOn] = useState(false);
	const [loading, setLoading] = useState(false);
	const [initializing, setInitializing] = useState(true);

	// Fetch current state when component mounts
	useEffect(() => {
		const fetchCurrentState = async () => {
		try {
			const res = await fetch(
			"/api/v1/8ejBSj6BdhcILhRoOH9vdZlVGmBu4aF7/state/on"
			);
			const data = await res.json();
			setIsOn(data.value);
		} catch (err) {
			console.error("Error fetching current state:", err);
		} finally {
			setInitializing(false);
		}
		};

		fetchCurrentState();
	}, []);

	// Toggle Nanoleaf light on/off
	const toggleLight = async () => {
		const newState = !isOn;
		setLoading(true);
		try {
		const response = await fetch(
			"/api/v1/8ejBSj6BdhcILhRoOH9vdZlVGmBu4aF7/state",
			{
			method: "PUT",
			headers: { "Content-Type": "application/json", Connection: "close" },
			body: JSON.stringify({ on: { value: newState } }),
			}
		);

		if (!response.ok) {
			console.error("Failed to update state:", response.statusText);
		} else {
			setIsOn(newState);
		}
		} catch (error) {
		console.error("Error:", error);
		} finally {
		setLoading(false);
		}
	};

	if (initializing) {
		return (
		<div style={{ textAlign: "center", marginTop: "30px" }}>
			<p>Loading current light state...</p>
		</div>
		);
	}

	return (
		<div style={{ textAlign: "center", marginTop: "30px" }}>
		<button
			onClick={toggleLight}
			disabled={loading}
			style={{
			padding: "12px 24px",
			fontSize: "16px",
			backgroundColor: isOn ? "green" : "gray",
			color: "white",
			border: "none",
			borderRadius: "8px",
			cursor: "pointer",
			opacity: loading ? 0.6 : 1,
			}}
		>
			{loading ? "Updating..." : isOn ? "Turn Off" : "Turn On"}
		</button>
		</div>
	);
	};

export default NanoleafControl;
