'use client';
import { useState } from 'react';
export default function DeleteBtn({ action, id }) {
  const [sure, setSure] = useState(false);
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      {sure ? (
        <>
          <button className="btn red">Sahkan padam</button>{' '}
          <button type="button" className="btn" onClick={() => setSure(false)}>Batal</button>
        </>
      ) : <button type="button" className="btn" onClick={() => setSure(true)}>Padam</button>}
    </form>
  );
}
