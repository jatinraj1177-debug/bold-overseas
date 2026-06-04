"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

const features = [
"Expert Guidance",
"Personalized Support",
"End-to-End Assistance",
"Visa Success Support",
"Worldwide Network",
]

export default function AboutSection() {

const [ref,inView] = useInView({
triggerOnce:true,
threshold:0.1,
})

return (

<section
id="about"
ref={ref}
className="
py-20
bg-white
overflow-hidden
"
>

<div
className="
max-w-7xl
mx-auto
px-4
sm:px-6
lg:px-8
"
>

<div
className="
grid
lg:grid-cols-2
gap-14
items-center
"
>

{/* LEFT IMAGE */}

<motion.div

initial={{
opacity:0,
x:-40
}}

animate={
inView
? {opacity:1,x:0}
:{}
}

transition={{
duration:0.8
}}

>

<div
className="
relative
w-full
h-[500px]
rounded-[28px]
overflow-hidden
shadow-2xl
"
>

<div
className="
w-full
h-full

flex
items-center
justify-center

bg-white
"
>

<Image
  src="/bold-logo.png"
  alt="Bold Overseas Logo"
  width={600}
  height={300}
  priority
  className="
    w-full
    h-full
    object-contain
    p-6
  "
/>

</div>

</div>

</motion.div>

{/* RIGHT CONTENT */}

<motion.div

initial={{
opacity:0,
x:40
}}

animate={
inView
? {opacity:1,x:0}
:{}
}

transition={{
duration:0.8,
delay:0.2
}}

>

<p
className="
text-[#1D4ED8]
uppercase
font-semibold
tracking-[0.15em]
mb-4
"
>

ABOUT BOLD OVERSEAS

</p>

<h2
className="
text-4xl
lg:text-6xl
font-bold
leading-tight
text-[#0B3B7A]
mb-6
"
>

Your Trusted Partner
in Global Education

</h2>

<p
className="
text-gray-600
text-lg
leading-relaxed
mb-10
"
>

Bold Overseas is a premier overseas education consultancy helping students achieve global education dreams through expert counselling, university admissions support, visa guidance, and personalized mentoring.

</p>

<div
className="
grid
sm:grid-cols-2
gap-4
"
>

{

features.map((item)=>(

<div

key={item}

className="
px-5
py-4
rounded-2xl
border
bg-white
shadow-sm
font-medium
text-gray-700
hover:shadow-md
transition
"

>

{item}

</div>

))

}

</div>

</motion.div>

</div>

</div>

</section>

)

}