'use client'
// Temporarily disable client-side DB access to avoid blank page
// Move this logic to a server action or API route later
import { useUser } from '@clerk/nextjs'
import React, { useEffect } from 'react'

// import { db } from '@/configs/db';
// import { USER_TABLE } from '@/configs/schema';
// import { eq } from 'drizzle-orm';

const Provider = ({ children }) => {
  const { user, isLoaded } = useUser();

  useEffect(() => {
    // Disabled: client-side DB calls can break rendering and expose secrets.
    // if (isLoaded && user) {
    //   checkIsNewUser();
    // }
  }, [isLoaded, user]);

  // async function checkIsNewUser() {
  //   const email = user?.primaryEmailAddress?.emailAddress;
  //   const name = user?.fullName;
  //   if (!email || !name) return;
  //   const result = await db
  //     .select()
  //     .from(USER_TABLE)
  //     .where(eq(USER_TABLE.email, email));
  //   if (!result || result.length === 0) {
  //     await db.insert(USER_TABLE).values({
  //       userName: name,
  //       email: email,
  //       isMember: false,
  //     });
  //   }
  // }

  return <div>{children}</div>
}

export default Provider;