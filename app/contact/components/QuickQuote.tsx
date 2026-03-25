"use client";
import React, { useState } from "react";
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { projectType } from "@/data/data";
import {
  quickQuoteResponseFormSchema,
  quickQuoteResponseFormType,
} from "@/schema/schema";
import { Input } from "@/components/ui/input";

export default function QuickQuoteRequest() {
  const [loading, setLoading] = useState(false);

  // create the form hook
  const form = useForm({
    resolver: zodResolver(quickQuoteResponseFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phoneNumber: "+234...",
      servicesRequired: "local-delivery",
      projectDetails: "",
    },
  });

  //   submit handler
  async function onSubmit(data: quickQuoteResponseFormType) {
    try {
      setLoading(true);
      const res = await fetch("/api/get-a-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: data.fullName,
          email: data.fullName,
          phoneNumber: data.phoneNumber,
          servicesRequired: data.servicesRequired,
          projectDetails: data.projectDetails,
        }),
      });

      const result = await res.json();
      if (result.success) {
        toast.success(result.message);
        form.reset();
      } else {
        toast.error(result.message);
      }
    } catch (err) {
      console.error(err);
      toast.error("Upload failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-brand-white mx-auto px-10 pb-14 pt-10 rounded-xl ">
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="mb-4">
          <h2 className="text-2xl text-brand-black font-bold">
            Quick Quote Request
          </h2>
          <p>
            Fill out the form below and our team will get back to you within 24
            business hours.
          </p>
        </div>

        <FieldGroup>
          <div className="flex sm:flex-row flex-col gap-6">
            {/* full name field */}
            <Controller
              name="fullName"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Full Name</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    className="bg-brand-white border border-brand-black rounded-md px-3 py-[10px]"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            {/* visitor email */}
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Email Address</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    type="email"
                    className="bg-brand-white border border-brand-black rounded-md px-3 py-[10px]"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>

          <div className="flex sm:flex-row flex-col gap-6">
            <Controller
              name="phoneNumber"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Phone Number</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    type="text"
                    className="bg-brand-white border border-brand-black rounded-md px-3 py-[10px]"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="servicesRequired"
              control={form.control}
              render={({
                field: { onChange, onBlur, ...field },
                fieldState,
              }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Service Required</FieldLabel>
                  <Select {...field} onValueChange={onChange}>
                    <SelectTrigger
                      id={field.name}
                      onBlur={onBlur}
                      className="w-[180px] rounded-md"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-white border border-brand-black border-brand-black shadow-lg rounded-xl">
                      {projectType.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>

          {/* Description */}
          <Controller
            name="projectDetails"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldContent>
                  <FieldLabel htmlFor={field.name}>Project details</FieldLabel>
                </FieldContent>
                <Textarea
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Tell us about your needs..."
                  className="bg-brand-white border border-brand-black rounded-md px-3 py-4 field-sizing-content"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Button
            className="w-full bg-brand-blue py-6 text-brand-white shadow-md"
            disabled={loading}
            type="submit"
          >
            {loading ? "Sending your quote" : "Send your quote"}
          </Button>
        </FieldGroup>
      </form>
    </div>
  );
}
