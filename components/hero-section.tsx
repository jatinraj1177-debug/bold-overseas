"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import Link from "next/link"

const studentAvatars = [
"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
]

const stats = [
{
number:"300+",
label:"Universities",
},
{
number:"95%",
label:"Visa Success Rate",
},
{
number:"20,000+",
label:"Students Placed",
},
{
number:"120+",
label:"Expert Counselors",
},
]

export default function HeroSection(){

const [ref,inView]=useInView({
triggerOnce:true,
threshold:0.1
})

return(

<section
id="home"
ref={ref}
className="
relative
bg-white
overflow-hidden
pt-24
pb-16
"
>

<div
className="
max-w-[1440px]
mx-auto
px-6
lg:px-10
"
>
<div
className="
grid
lg:grid-cols-2
gap-10
items-center
"
>

{/* LEFT */}

<motion.div

initial={{
opacity:0,
x:-40
}}

animate={
inView
?
{
opacity:1,
x:0
}
:{}
}

transition={{
duration:0.8
}}

>

<p
className="
text-lg
lg:text-xl
text-gray-600
mb-5
"
>

Your Dream,
Our Guidance

<span
className="
text-blue-600
font-medium
ml-2
"
>

Global Opportunities!

</span>

</p>

<h1
className="
text-[52px]
lg:text-[78px]
leading-[0.95]
font-bold
text-[#0B3B7A]
"
>

Study Abroad

<br/>

Programs:

<br/>

Our Path,

</h1>

<p
className="
text-blue-600
italic
mt-4
text-[50px]
lg:text-[74px]
leading-none
"
>

Your Destination

</p>

<p
className="
mt-8
text-gray-600
text-lg
max-w-xl
leading-relaxed
"
>

Trusted overseas education consultants guiding you to top study abroad opportunities worldwide.

</p>

<div
className="
flex
flex-wrap
gap-3
mt-8
"
>

<button
className="
bg-[#0B3B7A]
text-white
px-7
py-4
rounded-full
font-semibold
"
>

Book Call With CEO

</button>

<a
href="tel:9717114433"
className="
border
px-6
py-4
rounded-xl
"
>

9717114433

</a>

<a
href="https://wa.me/919717114433"
target="_blank"
className="
border
px-6
py-4
rounded-xl
"
>

Chat On WhatsApp

</a>

</div>

<div
className="
flex
items-center
gap-4
mt-8
"
>

<div
className="
flex
-space-x-3
"
>

{
studentAvatars.map((avatar,i)=>(

<img
key={i}
src={avatar}
alt=""
className="
w-10
h-10
rounded-full
border-2
border-white
"
/>

))
}

</div>

<p
className="
text-gray-600
"
>

20,000+ students achieved study abroad dreams

</p>

</div>

</motion.div>


{/* RIGHT */}

<motion.div

initial={{
opacity:0,
x:50
}}

animate={
inView
?
{
opacity:1,
x:0
}
:{}
}

transition={{
duration:0.8
}}

className="
relative
flex
justify-center
items-center
"
>

<div
className="
relative
w-full
h-[650px]
lg:h-[700px]
"
>

<Image
src="/hero/landing-hero.png"
alt="Bold Overseas"
fill
priority
className="
object-contain
scale-[1.22]
origin-center
"
/>

</div>

</motion.div>

</div>


<div
className="
grid
grid-cols-2
lg:grid-cols-4
gap-5
mt-4
"
>

{
stats.map((item)=>(

<div

key={item.label}

className="
bg-white
border
rounded-2xl
p-6
shadow-md
text-center
"

>

<h3
className="
text-3xl
font-bold
text-[#0B3B7A]
"
>

{item.number}

</h3>

<p
className="
text-gray-600
mt-2
"
>

{item.label}

</p>

</div>

))
}

</div>


<div
className="
flex
justify-center
mt-10
"
>

<Link

href="/destinations"

className="
bg-[#0B3B7A]
hover:bg-blue-700
text-white
font-semibold
px-8
py-4
rounded-full
transition
"

>

Explore Destinations

</Link>

</div>

</div>

</section>

)

}