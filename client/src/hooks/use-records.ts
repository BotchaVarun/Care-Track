import { useState, useEffect } from "react";
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  addDoc, 
  deleteDoc, 
  doc, 
  updateDoc,
  serverTimestamp 
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "./use-auth";
import type { MedicalRecord } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export interface MedicalRecordWithId extends MedicalRecord {
  id: string;
}

export function useRecords() {
  const { user } = useAuth();
  const [records, setRecords] = useState<MedicalRecordWithId[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    if (!user) {
      setRecords([]);
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, "patients", user.uid, "medicalRecords"),
      orderBy("date", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const recordsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as MedicalRecordWithId[];
      setRecords(recordsData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching records:", error);
      toast({
        title: "Error",
        description: "Failed to load medical records.",
        variant: "destructive",
      });
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user, toast]);

  const addRecord = async (data: MedicalRecord) => {
    if (!user) return;
    try {
      await addDoc(collection(db, "patients", user.uid, "medicalRecords"), {
        ...data,
        createdAt: serverTimestamp(),
      });
      toast({
        title: "Success",
        description: "Medical record added successfully.",
      });
    } catch (error) {
      console.error("Error adding record:", error);
      toast({
        title: "Error",
        description: "Failed to add record.",
        variant: "destructive",
      });
      throw error;
    }
  };

  const updateRecord = async (id: string, data: Partial<MedicalRecord>) => {
    if (!user) return;
    try {
      const docRef = doc(db, "patients", user.uid, "medicalRecords", id);
      await updateDoc(docRef, data);
      toast({
        title: "Success",
        description: "Medical record updated.",
      });
    } catch (error) {
      console.error("Error updating record:", error);
      toast({
        title: "Error",
        description: "Failed to update record.",
        variant: "destructive",
      });
      throw error;
    }
  };

  const deleteRecord = async (id: string) => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, "patients", user.uid, "medicalRecords", id));
      toast({
        title: "Success",
        description: "Medical record deleted.",
      });
    } catch (error) {
      console.error("Error deleting record:", error);
      toast({
        title: "Error",
        description: "Failed to delete record.",
        variant: "destructive",
      });
      throw error;
    }
  };

  return { records, loading, addRecord, updateRecord, deleteRecord };
}
