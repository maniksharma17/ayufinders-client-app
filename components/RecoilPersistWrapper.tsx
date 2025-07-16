// components/RecoilPersistGate.tsx
import { useRecoilValueLoadable } from "recoil";
import React from "react";
import { userAtom } from "@/store/user";

export default function RecoilPersistGate({ children }: { children: React.ReactNode }) {
  const loadable = useRecoilValueLoadable(userAtom);

  if (loadable.state !== "hasValue") return null; // wait for hydration
  return <>{children}</>;
}
