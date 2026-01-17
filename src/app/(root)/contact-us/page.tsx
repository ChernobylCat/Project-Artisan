"use client";

import React, { useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { LinkedinIcon, MailIcon } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import Image from "next/image";
import { createContact } from "@/lib/actions/contact.actions";

const ContactUsPage = () => {
  const [hearFrom, setHearFrom] = useState("");
  const [whatService, setWhatService] = useState("");
  const [startWhen, setStartWhen] = useState("");
  const [deadlineWhen, setDeadlineWhen] = useState("");
  const [reqsIsReady, setReqsIsReady] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const FormSchema = z.object({
    fullname: z.string().min(2, {
      message: "Full Name must be at least 3 characters.",
    }),
    email: z.string(),
    project_description: z.string().min(20, {
      message: "Project Description must be at least 20 characters.",
    }),
  });

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      fullname: "",
      email: "",
      project_description: "",
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    if (
      hearFrom === "" ||
      whatService === "" ||
      startWhen === "" ||
      deadlineWhen === "" ||
      reqsIsReady === ""
    ) {
      toast({
        title: "Please fill all the fields",
        variant: "destructive",
      });

      return;
    }

    try {
      setIsLoading(true);
      const body = {
        ...data,
        hear_from: hearFrom,
        what_service: whatService,
        start_when: startWhen,
        deadline_when: deadlineWhen,
        reqs_is_ready: reqsIsReady,
      };

      await createContact(body)
        .then(() => {
          toast({
            description: "Your message has been sent.",
          });

          form.reset();
          setHearFrom("");
          setWhatService("");
          setStartWhen("");
          setDeadlineWhen("");
          setReqsIsReady("");
        })
        .finally(() => {
          setIsLoading(false);
        });
    } catch (error: unknown) {
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: `There was a problem with your request`,
      });
      console.error(error);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 ">
          <div className="flex flex-col gap-8 mb-12">
            <p className="text-3xl uppercase">Contact Info</p>
            <FormField
              control={form.control}
              name="fullname"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name *</FormLabel>
                  <FormControl>
                    <Input
                      className="text-black font-semibold text-lg"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address *</FormLabel>
                  <FormControl>
                    <Input
                      className="text-black font-semibold text-lg"
                      placeholder=""
                      type="email"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="project_description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Description (Min 20 Chars) *</FormLabel>
                  <FormControl>
                    <Textarea
                      className="text-black font-semibold text-base"
                      rows={6}
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Please Describe Your Project Detail
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div>
              <p className="mb-4">Where did you hear about us? *</p>
              <ToggleGroup
                className="flex flex-wrap gap-3 w-full justify-start"
                type="multiple"
                onValueChange={(e: string[]) => setHearFrom(e.join(","))}
                value={hearFrom.split(",")}
              >
                <ToggleGroupItem
                  className="rounded-full border px-12"
                  value="Discord"
                >
                  Discord
                </ToggleGroupItem>
                <ToggleGroupItem
                  className="rounded-full border px-12"
                  value="LinkedIn"
                >
                  LinkedIn
                </ToggleGroupItem>
                <ToggleGroupItem
                  className="rounded-full border px-12"
                  value="Referral"
                >
                  Referral
                </ToggleGroupItem>
                <ToggleGroupItem
                  className="rounded-full border px-12"
                  value="Google"
                >
                  Google
                </ToggleGroupItem>
                <ToggleGroupItem
                  className="rounded-full border px-12"
                  value="Social Media"
                >
                  Social Media
                </ToggleGroupItem>
                <ToggleGroupItem
                  className="rounded-full border px-12"
                  value="Other"
                >
                  Other
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
          </div>
          <div className="flex flex-col gap-8 mb-12">
            <p className="uppercase text-3xl">Project Info</p>
            <div>
              <p className="mb-2">What Service Do You Need? *</p>
              <ToggleGroup
                className="flex justify-start gap-3"
                type="single"
                onValueChange={(e: string) => setWhatService(e)}
                value={whatService}
              >
                <ToggleGroupItem
                  className="border rounded-full"
                  value="Web Development"
                >
                  Web Development
                </ToggleGroupItem>
                <ToggleGroupItem
                  className="border rounded-full"
                  value="Mobile Development"
                >
                  Mobile Development
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
            <div>
              <p className="mb-2">When Do We Start? *</p>
              <ToggleGroup
                className="flex flex-wrap justify-start gap-3"
                type="single"
                onValueChange={(e: string) => setStartWhen(e)}
                value={startWhen}
              >
                <ToggleGroupItem
                  className="border px-12 rounded-full"
                  value="Now"
                >
                  Now
                </ToggleGroupItem>
                <ToggleGroupItem
                  className="border px-12 rounded-full"
                  value="In 3 Days"
                >
                  In 3 Days
                </ToggleGroupItem>
                <ToggleGroupItem
                  className="border px-12 rounded-full"
                  value="In 1-2 Weeks"
                >
                  In 1-2 Weeks
                </ToggleGroupItem>
                <ToggleGroupItem
                  className="border px-12 rounded-full"
                  value="In 1 Month"
                >
                  In 1 Month
                </ToggleGroupItem>
                <ToggleGroupItem
                  className="border px-12 rounded-full"
                  value="Later"
                >
                  Later
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
            <div>
              <p className="mb-2">Any Deadlines? *</p>
              <ToggleGroup
                className="flex flex-wrap justify-start gap-3"
                type="single"
                onValueChange={(e: string) => setDeadlineWhen(e)}
                value={deadlineWhen}
              >
                <ToggleGroupItem
                  className="border px-12 rounded-full"
                  value="In 1 Week"
                >
                  In 1 Week
                </ToggleGroupItem>
                <ToggleGroupItem
                  className="border px-12 rounded-full"
                  value="Within The Next Month"
                >
                  Within The Next Month
                </ToggleGroupItem>
                <ToggleGroupItem
                  className="border px-12 rounded-full"
                  value="3+ Months"
                >
                  3+ Months
                </ToggleGroupItem>
                <ToggleGroupItem
                  className="border px-12 rounded-full"
                  value="No Deadline"
                >
                  No Deadline
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
            <div>
              <p className="mb-2">
                Do You Have Your Design or Requirements Ready? *
              </p>
              <ToggleGroup
                className="flex flex-wrap justify-start gap-3"
                type="single"
                onValueChange={(e: string) => setReqsIsReady(e)}
                value={reqsIsReady}
              >
                <ToggleGroupItem
                  className="border px-12 rounded-full"
                  value="Yes"
                >
                  Yes
                </ToggleGroupItem>
                <ToggleGroupItem
                  className="border px-12 rounded-full"
                  value="No"
                >
                  No
                </ToggleGroupItem>
              </ToggleGroup>
              <p className="mt-2 text-xs text-[#D3D3D3] font-light">
                This is to ensure a smooth and seamless process
              </p>
            </div>
            <Button
              className="bg-[#0A0A0A] border text-white py-6 rounded-full"
              type="submit"
              disabled={isLoading}
            >
              Submit
            </Button>
          </div>
          <div className="flex flex-col gap-8">
            <p className="uppercase text-3xl">Other Ways</p>
            <div className="flex flex-col gap-8">
              <Separator />
              <p className="flex items-center gap-3">
                <MailIcon className="mb-1" />
                <a
                  className="hover:text-blue-300"
                  href="mailto:daffanh.dev@gmail.com"
                >
                  daffanh.dev@gmail.com
                </a>
              </p>
              <Separator />
              <p className="items-start gap-3 flex items-center">
                <span className="flex gap-3 items-center">
                  <LinkedinIcon className="mb-2" />
                </span>
                <Link
                  className="hover:text-blue-300"
                  replace
                  href={"https://www.linkedin.com/in/daffa-nabil-hartono"}
                  target="_blank"
                >
                  https://www.linkedin.com/in/daffa-nabil-hartono
                </Link>
              </p>
              <Separator />
              <a
                aria-label="Chat on WhatsApp"
                href="https://wa.me/6285156670705"
                target="_blank"
              >
                {" "}
                <Image
                  alt="Chat on WhatsApp"
                  src="/img/logo/WhatsAppButtonGreenSmall.svg"
                  width={240}
                  height={240}
                />
              </a>

              <Separator />
            </div>
          </div>
        </div>
      </form>
    </Form>
  );
};
export default ContactUsPage;
