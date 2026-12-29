import Image from 'next/image';
import Link from 'next/link';

export default function DoctorLinks({ doctors }) {
  return (
    <ul className="doctorLinks" role="list">
      {doctors.map((d) => (
        <li key={d.slug}>
          <Image src={d.photo} alt="" width={90} height={110} loading="lazy" sizes="90px" />
          <p><Link href={`/team/${d.slug}`}>{d.name}</Link><span>{d.role}</span><span>{d.languages}</span></p>
        </li>
      ))}
    </ul>
  );
}
