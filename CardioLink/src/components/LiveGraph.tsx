"use client";

import { useEffect, useState } from "react";
import  supabase  from "@/lib/supabaseClient";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

interface LiveData {
  time: string;
  heart_rate: number;
  spo2: number;
  hrv: number;
  temperature: number;
}

export default function LiveGraph() {
  const [liveData, setLiveData] = useState<LiveData[]>([]);

  // Fetch latest readings
  const fetchData = async () => {
    const { data, error } = await supabase
      .from("heart_monitor_data")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(10);

    if (error) {
      console.error("Supabase Error:", error.message);
      return;
    }

    if (!data) return;

    const formatted = data
      .reverse()
      .map((row: any) => ({
        time: new Date(row.created_at).toLocaleTimeString(),
        heart_rate: Number(row.heart_rate),
        spo2: Number(row.spo2),
        hrv: Number(row.hrv),
        temperature: Number(row.temperature),
      }));

    setLiveData(formatted);
  };

  useEffect(() => {
    // Initial Load
    fetchData();

    // Realtime Updates
    const channel = supabase
      .channel("heart_monitor_live")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "heart_monitor_data",
        },
        () => {
          fetchData();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <><div className="bg-white p-5 rounded-2xl shadow-lg">
      <h2 className="text-xl font-bold mb-5 text-gray-800">
        ❤️ Live Cardio Monitor
      </h2>

      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={liveData}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="time" />

          <YAxis />

          <Tooltip />

          <Legend />

          {/* Heart Rate */}
          <Line
            type="monotone"
            dataKey="heart_rate"
            stroke="#ef4444"
            strokeWidth={3}
            dot={false}
            name="Heart Rate (BPM)"
            animationDuration={500} />

          {/* SpO2 */}
          <Line
            type="monotone"
            dataKey="spo2"
            stroke="#22c55e"
            strokeWidth={3}
            dot={false}
            name="SpO₂ (%)"
            animationDuration={500} />


        </LineChart>
      </ResponsiveContainer>
    </div><div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-2xl shadow-lg">
          <h2 className="text-xl font-bold mb-4 text-gray-800">
            💙 Heart Rate Variability
          </h2>

          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={liveData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Legend />

              <Line
                type="monotone"
                dataKey="hrv"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={false}
                name="HRV (ms)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow-lg">
  <h2 className="text-xl font-bold mb-4 text-gray-800">
    🌡️ Body Temperature
  </h2>

  <ResponsiveContainer width="100%" height={280}>
    <LineChart data={liveData}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="time" />
      <YAxis domain={[34, 40]} />
      <Tooltip />
      <Legend />

      <Line
        type="monotone"
        dataKey="temperature"
        stroke="#f97316"
        strokeWidth={3}
        dot={false}
        name="Temperature (°C)"
      />
    </LineChart>
  </ResponsiveContainer>
</div>
      </div>
      
      </>
  );
}