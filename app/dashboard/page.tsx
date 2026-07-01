import { supabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const { data: calls } = await supabaseAdmin
    .from("calls")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);

  const { data: appointments } = await supabaseAdmin
    .from("appointments")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);

  return (
    <main style={{ fontFamily: "sans-serif", padding: 24 }}>
      <h1>Bloom Dental — Call & Appointment Log</h1>

      <h2>Recent Calls</h2>
      <table border={1} cellPadding={6}>
        <thead>
          <tr>
            <th>Time</th>
            <th>From</th>
            <th>Reason</th>
            <th>Emergency</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {calls?.map((c) => (
            <tr key={c.id}>
              <td>{new Date(c.created_at).toLocaleString()}</td>
              <td>{c.caller_number}</td>
              <td>{c.reason}</td>
              <td>{c.is_emergency ? "YES" : ""}</td>
              <td>{c.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 style={{ marginTop: 32 }}>Appointments</h2>
      <table border={1} cellPadding={6}>
        <thead>
          <tr>
            <th>Created</th>
            <th>Patient</th>
            <th>Phone</th>
            <th>Reason</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {appointments?.map((a) => (
            <tr key={a.id}>
              <td>{new Date(a.created_at).toLocaleString()}</td>
              <td>{a.patient_name}</td>
              <td>{a.patient_phone}</td>
              <td>{a.reason}</td>
              <td>{a.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
