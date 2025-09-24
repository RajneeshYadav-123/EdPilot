import React, { useState, useEffect, useMemo } from 'react';


const collegeData = [
  {
    id: 1,
    ranking: 1,
    name: 'Indian Institute of Technology Kanpur (IITK)',
    city: 'Kanpur',
    established: 1959,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'M.Tech', duration: 2 }, { name: 'MBA', duration: 2 }, { name: 'PhD', duration: 5 } ],
    placements: { averagePackage: '28.7 LPA', highestPackage: '1.9 Cr', rate: '82%' },
    imageUrl: 'https://images.unsplash.com/photo-1627556704243-5f0772d6020a?q=80&w=870&auto=format&fit=crop',
  },
  {
    id: 2,
    ranking: 2,
    name: 'Indian Institute of Technology (BHU) Varanasi',
    city: 'Varanasi',
    established: 1919,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'MBBS', duration: 5 }, { name: 'M.Tech', duration: 2 }, { name: 'B.Pharma', duration: 4 } ],
    placements: { averagePackage: '25 LPA', highestPackage: '1.68 Cr', rate: '85%' },
    imageUrl: 'https://images.unsplash.com/photo-1590012204555-2f410a5a57e4?q=80&w=870&auto=format&fit=crop',
  },
  {
    id: 3,
    ranking: 3,
    name: 'Indian Institute of Management Lucknow (IIML)',
    city: 'Lucknow',
    established: 1984,
    courses: [ { name: 'MBA', duration: 2 }, { name: 'PhD', duration: 5 } ],
    placements: { averagePackage: '31 LPA', highestPackage: '1 Cr', rate: '100%' },
    imageUrl: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?q=80&w=870&auto=format&fit=crop',
  },
  {
    id: 4,
    ranking: 4,
    name: 'Motilal Nehru National Institute of Technology (MNNIT)',
    city: 'Allahabad',
    established: 1961,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'MCA', duration: 3 }, { name: 'MBA', duration: 2 } ],
    placements: { averagePackage: '20 LPA', highestPackage: '1.35 Cr', rate: '95%' },
    imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=880&auto=format&fit=crop',
  },
  {
    id: 5,
    ranking: 5,
    name: 'Amity University, Noida',
    city: 'Noida',
    established: 1986,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'BBA', duration: 3 }, { name: 'MBA', duration: 2 }, { name: 'B.Pharma', duration: 4 } ],
    placements: { averagePackage: '5.5 LPA', highestPackage: '30 LPA', rate: '90%' },
    imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=870&auto=format&fit=crop',
  },
  {
    id: 6,
    ranking: 6,
    name: 'Indian Institute of Information Technology Allahabad (IIITA)',
    city: 'Allahabad',
    established: 1999,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'M.Tech', duration: 2 }, { name: 'MBA', duration: 2 } ],
    placements: { averagePackage: '30 LPA', highestPackage: '1.4 Cr', rate: '98%' },
    imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=870&auto=format&fit=crop',
  },
  {
    id: 7,
    ranking: 7,
    name: 'Banaras Hindu University (BHU)',
    city: 'Varanasi',
    established: 1916,
    courses: [ { name: 'B.Sc', duration: 3 }, { name: 'BA', duration: 3 }, { name: 'MBBS', duration: 5 } ],
    placements: { averagePackage: '8 LPA', highestPackage: '40 LPA', rate: '75%' },
    imageUrl: 'https://images.unsplash.com/photo-1617886322207-6f504e7472c5?q=80&w=870&auto=format&fit=crop',
  },
  {
    id: 8,
    ranking: 8,
    name: 'Aligarh Muslim University (AMU)',
    city: 'Aligarh',
    established: 1875,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'MBBS', duration: 5 }, { name: 'BA', duration: 3 } ],
    placements: { averagePackage: '7.5 LPA', highestPackage: '35 LPA', rate: '70%' },
    imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=870&auto=format&fit=crop',
  },
  {
    id: 9,
    ranking: 9,
    name: 'King George\'s Medical University (KGMU)',
    city: 'Lucknow',
    established: 1905,
    courses: [ { name: 'MBBS', duration: 5 }, { name: 'BDS', duration: 5 }, { name: 'MD', duration: 3 } ],
    placements: { averagePackage: '15 LPA', highestPackage: 'N/A', rate: '100%' },
    imageUrl: 'https://images.unsplash.com/photo-1584515933487-779824d27929?q=80&w=870&auto=format&fit=crop',
  },
  {
    id: 10,
    ranking: 10,
    name: 'Shiv Nadar University',
    city: 'Greater Noida',
    established: 2011,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'B.Sc', duration: 3 }, { name: 'MBA', duration: 2 } ],
    placements: { averagePackage: '11 LPA', highestPackage: '70 LPA', rate: '92%' },
    imageUrl: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?q=80&w=870&auto=format&fit=crop',
  },
  {
    id: 11,
    ranking: 11,
    name: 'Jaypee Institute of Information Technology (JIIT)',
    city: 'Noida',
    established: 2001,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'M.Tech', duration: 2 }, { name: 'BBA', duration: 3 } ],
    placements: { averagePackage: '10 LPA', highestPackage: '1.15 Cr', rate: '94%' },
    imageUrl: 'https://images.unsplash.com/photo-1554475901-4538963131ba?q=80&w=870&auto=format&fit=crop',
  },
  {
    id: 12,
    ranking: 12,
    name: 'Harcourt Butler Technical University (HBTU)',
    city: 'Kanpur',
    established: 1921,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'MCA', duration: 3 }, { name: 'M.Tech', duration: 2 } ],
    placements: { averagePackage: '9 LPA', highestPackage: '60 LPA', rate: '90%' },
    imageUrl: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d3?q=80&w=870&auto=format&fit=crop',
  },
  {
    id: 13,
    ranking: 13,
    name: 'Institute of Engineering and Technology (IET)',
    city: 'Lucknow',
    established: 1984,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'MCA', duration: 3 }, { name: 'MBA', duration: 2 } ],
    placements: { averagePackage: '7 LPA', highestPackage: '50 LPA', rate: '85%' },
    imageUrl: 'https://images.unsplash.com/photo-1532649538693-79a2d5974e15?q=80&w=870&auto=format&fit=crop',
  },
  {
    id: 14,
    ranking: 14,
    name: 'Galgotias University',
    city: 'Greater Noida',
    established: 2011,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'BBA', duration: 3 }, { name: 'B.Pharma', duration: 4 } ],
    placements: { averagePackage: '5 LPA', highestPackage: '44 LPA', rate: '88%' },
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=932&auto=format&fit=crop',
  },
  {
    id: 15,
    ranking: 15,
    name: 'University of Lucknow',
    city: 'Lucknow',
    established: 1867,
    courses: [ { name: 'BA', duration: 3 }, { name: 'B.Com', duration: 3 }, { name: 'LLB', duration: 3 } ],
    placements: { averagePackage: '4 LPA', highestPackage: '15 LPA', rate: '60%' },
    imageUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1032&auto=format&fit=crop',
  },
  {
    id: 16,
    ranking: 16,
    name: 'Sharda University',
    city: 'Greater Noida',
    established: 2009,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'MBBS', duration: 5 }, { name: 'B.Des', duration: 4 } ],
    placements: { averagePackage: '4.5 LPA', highestPackage: '40 LPA', rate: '85%' },
    imageUrl: 'https://images.unsplash.com/photo-1607237138185-e894ee31b2af?q=80&w=870&auto=format&fit=crop',
  },
  {
    id: 17,
    ranking: 17,
    name: 'Indian Institute of Information Technology Lucknow (IIITL)',
    city: 'Lucknow',
    established: 2015,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'PhD', duration: 5 } ],
    placements: { averagePackage: '25 LPA', highestPackage: '1.2 Cr', rate: '100%' },
    imageUrl: 'https://images.unsplash.com/photo-1611649973829-8a8b671a8a2b?q=80&w=870&auto=format&fit=crop',
  },
  {
    id: 18,
    ranking: 18,
    name: 'Kamla Nehru Institute of Technology (KNIT)',
    city: 'Sultanpur',
    established: 1979,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'M.Tech', duration: 2 }, { name: 'MCA', duration: 3 } ],
    placements: { averagePackage: '6 LPA', highestPackage: '45 LPA', rate: '80%' },
    imageUrl: 'https://images.unsplash.com/photo-1517488629431-1a415a31a95c?q=80&w=870&auto=format&fit=crop',
  },
  {
    id: 19,
    ranking: 19,
    name: 'Ajay Kumar Garg Engineering College (AKGEC)',
    city: 'Ghaziabad',
    established: 1998,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'M.Tech', duration: 2 } ],
    placements: { averagePackage: '5 LPA', highestPackage: '1 Cr', rate: '90%' },
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=870&auto=format&fit=crop',
  },
  {
    id: 20,
    ranking: 20,
    name: 'KIET Group of Institutions',
    city: 'Ghaziabad',
    established: 1998,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'B.Pharma', duration: 4 }, { name: 'MBA', duration: 2 } ],
    placements: { averagePackage: '4.8 LPA', highestPackage: '48 LPA', rate: '93%' },
    imageUrl: 'https://images.unsplash.com/photo-1552581234-26160f608093?q=80&w=870&auto=format&fit=crop',
  },
  {
    id: 21,
    ranking: 21,
    name: 'GLA University',
    city: 'Mathura',
    established: 2010,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'BBA', duration: 3 }, { name: 'B.Pharma', duration: 4 } ],
    placements: { averagePackage: '6 LPA', highestPackage: '55 LPA', rate: '85%' },
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=871&auto=format&fit=crop',
  },
  {
    id: 22,
    ranking: 22,
    name: 'Babasaheb Bhimrao Ambedkar University (BBAU)',
    city: 'Lucknow',
    established: 1996,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'M.Sc', duration: 2 }, { name: 'LLB', duration: 3 } ],
    placements: { averagePackage: '4 LPA', highestPackage: '12 LPA', rate: '65%' },
    imageUrl: 'https://images.unsplash.com/photo-1531482615713-2c65778479b9?q=80&w=870&auto=format=fit',
  },
  {
    id: 23,
    ranking: 23,
    name: 'University of Allahabad',
    city: 'Allahabad',
    established: 1887,
    courses: [ { name: 'BA', duration: 3 }, { name: 'B.Sc', duration: 3 }, { name: 'LLB', duration: 3 } ],
    placements: { averagePackage: '3.5 LPA', highestPackage: '10 LPA', rate: '50%' },
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=870&auto=format&fit',
  },
  {
    id: 24,
    ranking: 24,
    name: 'ABES Engineering College',
    city: 'Ghaziabad',
    established: 2000,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'MCA', duration: 3 } ],
    placements: { averagePackage: '4.5 LPA', highestPackage: '44 LPA', rate: '88%' },
    imageUrl: 'https://images.unsplash.com/photo-1542744095-291d1f67b221?q=80&w=870&auto=format&fit',
  },
  {
    id: 25,
    ranking: 25,
    name: 'Dayalbagh Educational Institute',
    city: 'Agra',
    established: 1981,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'B.Com', duration: 3 }, { name: 'MBA', duration: 2 } ],
    placements: { averagePackage: '5 LPA', highestPackage: '20 LPA', rate: '75%' },
    imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=870&auto=format&fit',
  },
  {
    id: 26,
    ranking: 26,
    name: 'Bundelkhand Institute of Engineering & Technology (BIET)',
    city: 'Jhansi',
    established: 1989,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'MBA', duration: 2 } ],
    placements: { averagePackage: '5.5 LPA', highestPackage: '35 LPA', rate: '78%' },
    imageUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=869&auto=format&fit=crop',
  },
  {
    id: 27,
    ranking: 27,
    name: 'G.L. Bajaj Institute of Technology and Management',
    city: 'Greater Noida',
    established: 2007,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'MBA', duration: 2 }, { name: 'MCA', duration: 3 } ],
    placements: { averagePackage: '5.2 LPA', highestPackage: '58 LPA', rate: '85%' },
    imageUrl: 'https://images.unsplash.com/photo-1556761175-b413da4b248a?q=80&w=774&auto=format&fit=crop',
  },
  {
    id: 28,
    ranking: 28,
    name: 'SRM Institute of Science and Technology, Ghaziabad',
    city: 'Ghaziabad',
    established: 1997,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'MBA', duration: 2 }, { name: 'BCA', duration: 3 } ],
    placements: { averagePackage: '4 LPA', highestPackage: '30 LPA', rate: '80%' },
    imageUrl: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?q=80&w=870&auto=format=fit',
  },
  {
    id: 29,
    ranking: 29,
    name: 'Bennett University',
    city: 'Greater Noida',
    established: 2016,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'BBA', duration: 3 }, { name: 'LLB', duration: 5 } ],
    placements: { averagePackage: '10 LPA', highestPackage: '1.2 Cr', rate: '95%' },
    imageUrl: 'https://images.unsplash.com/photo-1622397914638-3f5f84d6571a?q=80&w=870&auto=format&fit=crop',
  },
  {
    id: 30,
    ranking: 30,
    name: 'Chhatrapati Shahu Ji Maharaj University',
    city: 'Kanpur',
    established: 1966,
    courses: [ { name: 'B.Pharma', duration: 4 }, { name: 'BBA', duration: 3 }, { name: 'M.Sc', duration: 2 } ],
    placements: { averagePackage: '3 LPA', highestPackage: '10 LPA', rate: '60%' },
    imageUrl: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=870&auto=format=fit',
  },
  {
    id: 31,
    ranking: 31,
    name: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
    city: 'Lucknow',
    established: 2000,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'B.Pharma', duration: 4 }, { name: 'MBA', duration: 2 } ],
    placements: { averagePackage: 'N/A', highestPackage: 'N/A', rate: 'N/A' },
    imageUrl: 'https://images.unsplash.com/photo-1622050410935-76571597375a?q=80&w=870&auto=format=fit',
  },
  {
    id: 32,
    ranking: 32,
    name: 'Noida Institute of Engineering and Technology (NIET)',
    city: 'Noida',
    established: 2001,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'B.Pharma', duration: 4 }, { name: 'MBA', duration: 2 } ],
    placements: { averagePackage: '6 LPA', highestPackage: '58 LPA', rate: '92%' },
    imageUrl: 'https://images.unsplash.com/photo-1579102719245-31azzi050510?q=80&w=870&auto=format=fit',
  },
  {
    id: 33,
    ranking: 33,
    name: 'IMS Engineering College',
    city: 'Ghaziabad',
    established: 2002,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'MBA', duration: 2 } ],
    placements: { averagePackage: '4.2 LPA', highestPackage: '30 LPA', rate: '85%' },
    imageUrl: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=870&auto=format=fit',
  },
  {
    id: 34,
    ranking: 34,
    name: 'JSS Academy of Technical Education',
    city: 'Noida',
    established: 1998,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'MBA', duration: 2 } ],
    placements: { averagePackage: '6.5 LPA', highestPackage: '57 LPA', rate: '90%' },
    imageUrl: 'https://images.unsplash.com/photo-1533750349088-cd938a9572e0?q=80&w=870&auto=format=fit',
  },
  {
    id: 35,
    ranking: 35,
    name: 'Raj Kumar Goel Institute of Technology (RKGIT)',
    city: 'Ghaziabad',
    established: 2000,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'B.Pharma', duration: 4 } ],
    placements: { averagePackage: '3.8 LPA', highestPackage: '15 LPA', rate: '80%' },
    imageUrl: 'https://images.unsplash.com/photo-1581093450021-4a7360aa9a2f?q=80&w=870&auto=format=fit',
  },
  {
    id: 36,
    ranking: 36,
    name: 'Meerut Institute of Engineering and Technology (MIET)',
    city: 'Meerut',
    established: 1997,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'B.Pharma', duration: 4 } ],
    placements: { averagePackage: '4.5 LPA', highestPackage: '30 LPA', rate: '88%' },
    imageUrl: 'https://images.unsplash.com/photo-1581092921445-981141b7a224?q=80&w=870&auto=format=fit',
  },
  {
    id: 37,
    ranking: 37,
    name: 'Institute of Medical Sciences (IMS-BHU)',
    city: 'Varanasi',
    established: 1960,
    courses: [ { name: 'MBBS', duration: 5 }, { name: 'BDS', duration: 5 } ],
    placements: { averagePackage: '18 LPA', highestPackage: 'N/A', rate: '100%' },
    imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=870&auto=format=fit',
  },
  {
    id: 38,
    ranking: 38,
    name: 'Chaudhary Charan Singh University',
    city: 'Meerut',
    established: 1965,
    courses: [ { name: 'BA', duration: 3 }, { name: 'M.Sc', duration: 2 } ],
    placements: { averagePackage: '3 LPA', highestPackage: '8 LPA', rate: '55%' },
    imageUrl: 'https://images.unsplash.com/photo-1594411440378-7f363878b323?q=80&w=871&auto=format=fit',
  },
  {
    id: 39,
    ranking: 39,
    name: 'Dr. Ram Manohar Lohia Avadh University',
    city: 'Ayodhya',
    established: 1975,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'MA', duration: 2 } ],
    placements: { averagePackage: '3.2 LPA', highestPackage: '10 LPA', rate: '60%' },
    imageUrl: 'https://images.unsplash.com/photo-1549488344-cbb6c34cf08b?q=80&w=774&auto=format=fit',
  },
  {
    id: 40,
    ranking: 40,
    name: 'Mahatma Jyotiba Phule Rohilkhand University',
    city: 'Bareilly',
    established: 1975,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'B.Pharma', duration: 4 } ],
    placements: { averagePackage: '3.5 LPA', highestPackage: '12 LPA', rate: '65%' },
    imageUrl: 'https://images.unsplash.com/photo-1525921429624-479b6a26d84d?q=80&w=870&auto=format=fit',
  },
  {
    id: 41,
    ranking: 41,
    name: 'Dr. B.R. Ambedkar University',
    city: 'Agra',
    established: 1927,
    courses: [ { name: 'BA', duration: 3 }, { name: 'B.Sc', duration: 3 } ],
    placements: { averagePackage: '2.5 LPA', highestPackage: '7 LPA', rate: '45%' },
    imageUrl: 'https://images.unsplash.com/photo-1571167129214-555e0540455a?q=80&w=870&auto=format=fit',
  },
  {
    id: 42,
    ranking: 42,
    name: 'Madan Mohan Malaviya University of Technology',
    city: 'Gorakhpur',
    established: 1962,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'MBA', duration: 2 } ],
    placements: { averagePackage: '7.2 LPA', highestPackage: '45 LPA', rate: '85%' },
    imageUrl: 'https://images.unsplash.com/photo-1555819717-251b14f143a4?q=80&w=870&auto=format=fit',
  },
  {
    id: 43,
    ranking: 43,
    name: 'Integral University',
    city: 'Lucknow',
    established: 1998,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'B.Arch', duration: 5 } ],
    placements: { averagePackage: '3.6 LPA', highestPackage: '14 LPA', rate: '70%' },
    imageUrl: 'https://images.unsplash.com/photo-1616527553350-a979201509a2?q=80&w=870&auto=format=fit',
  },
  {
    id: 44,
    ranking: 44,
    name: 'Babu Banarasi Das University',
    city: 'Lucknow',
    established: 2010,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'BDS', duration: 5 } ],
    placements: { averagePackage: '4.1 LPA', highestPackage: '20 LPA', rate: '75%' },
    imageUrl: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=870&auto=format=fit',
  },
  {
    id: 45,
    ranking: 45,
    name: 'Shobhit University',
    city: 'Meerut',
    established: 2007,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'B.A', duration: 3 } ],
    placements: { averagePackage: '3.5 LPA', highestPackage: '10 LPA', rate: '70%' },
    imageUrl: 'https://images.unsplash.com/photo-1606015488589-73a77d441315?q=80&w=870&auto=format=fit',
  },
  {
    id: 46,
    ranking: 46,
    name: 'Teerthanker Mahaveer University',
    city: 'Moradabad',
    established: 2008,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'MBBS', duration: 5 } ],
    placements: { averagePackage: '4 LPA', highestPackage: '18 LPA', rate: '78%' },
    imageUrl: 'https://images.unsplash.com/photo-1550751884-6ab593a31cbe?q=80&w=870&auto=format=fit',
  },
  {
    id: 47,
    ranking: 47,
    name: 'Invertis University',
    city: 'Bareilly',
    established: 1998,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'BCA', duration: 3 } ],
    placements: { averagePackage: '3.8 LPA', highestPackage: '15 LPA', rate: '75%' },
    imageUrl: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=870&auto=format=fit',
  },
  {
    id: 48,
    ranking: 48,
    name: 'Rama University',
    city: 'Kanpur',
    established: 2014,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'MBBS', duration: 5 } ],
    placements: { averagePackage: '3.5 LPA', highestPackage: '12 LPA', rate: '70%' },
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=870&auto=format=fit',
  },
  {
    id: 49,
    ranking: 49,
    name: 'IEC Group of Institutions',
    city: 'Greater Noida',
    established: 1981,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'B.Pharma', duration: 4 } ],
    placements: { averagePackage: '3.2 LPA', highestPackage: '10 LPA', rate: '65%' },
    imageUrl: 'https://images.unsplash.com/photo-1542820239-652319946440?q=80&w=870&auto=format=fit',
  },
  {
    id: 50,
    ranking: 50,
    name: 'United Group of Institutions',
    city: 'Allahabad',
    established: 1998,
    courses: [ { name: 'B.Tech', duration: 4 }, { name: 'MBA', duration: 2 } ],
    placements: { averagePackage: '4.0 LPA', highestPackage: '15 LPA', rate: '80%' },
    imageUrl: 'https://images.unsplash.com/photo-1628191137573-dee644125219?q=80&w=870&auto=format=fit',
  }
];


// --- REACT COMPONENT ---
const TopCollegesUP = () => {
  const [colleges] = useState(collegeData);
  const [filteredColleges, setFilteredColleges] = useState(colleges);
  const [filters, setFilters] = useState({ city: 'All', course: 'All', duration: 'All' });
  const [searchQuery, setSearchQuery] = useState('');

  // Memoize filter options to prevent recalculation on every render
  const filterOptions = useMemo(() => {
    const cities = ['All', ...new Set(colleges.map((c) => c.city))];
    const courses = ['All', ...new Set(colleges.flatMap((c) => c.courses.map((course) => course.name)))];
    const durations = ['All', ...new Set(colleges.flatMap((c) => c.courses.map((course) => course.duration.toString())))];
    return { cities, courses, durations };
  }, [colleges]);

  // Effect to apply filters whenever filters or search query change
  useEffect(() => {
    let result = colleges;

    if (searchQuery) {
      result = result.filter((college) =>
        college.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (filters.city !== 'All') {
      result = result.filter((college) => college.city === filters.city);
    }
    if (filters.course !== 'All') {
      result = result.filter((college) =>
        college.courses.some((course) => course.name === filters.course)
      );
    }
    if (filters.duration !== 'All') {
      result = result.filter((college) =>
        college.courses.some((course) => course.duration === parseInt(filters.duration, 10))
      );
    }
    setFilteredColleges(result);
  }, [filters, searchQuery, colleges]);
  
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };
  
  // A sub-component for displaying a single college card
  const CollegeCard = ({ college }) => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl relative flex flex-col">
      <div className="absolute top-3 -left-2 bg-indigo-800 text-white font-bold py-1 px-4 rounded-r-full shadow-md z-10">
        #{college.ranking}
      </div>
      <img src={college.imageUrl} alt={`${college.name}`} className="w-full h-52 object-cover" />
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold text-indigo-700 mb-1">{college.name}</h3>
        <p className="text-sm text-gray-500 mb-4">📍 {college.city} | Established: {college.established}</p>
        
        <div className="mb-4">
          <strong className="text-gray-800">Courses Offered:</strong>
          <div className="flex flex-wrap gap-2 mt-2">
            {college.courses.map((course) => (
              <span key={course.name} className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-3 py-1 rounded-full">
                {`${course.name} (${course.duration}yr)`}
              </span>
            ))}
          </div>
        </div>
        
        <div className="mt-auto p-4 bg-gray-50 border-l-4 border-indigo-500 rounded-r-lg">
          <h4 className="font-bold text-indigo-900 mb-2">Placement Highlights 📈</h4>
          <ul className="text-sm space-y-1 text-gray-700">
            <li><strong>Avg. Package:</strong> {college.placements.averagePackage}</li>
            <li><strong>Highest Package:</strong> {college.placements.highestPackage}</li>
            <li><strong>Placement Rate:</strong> {college.placements.rate}</li>
          </ul>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-extrabold text-center text-indigo-900 mb-4">Top Colleges Nearby</h1>
        <p className="text-center text-gray-600 mb-10">Search, filter, and explore the best colleges in the state.</p>
        
        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row items-center gap-4 p-4 mb-8 bg-white rounded-lg shadow-md sticky top-4 z-20">
          <input
            type="text"
            placeholder="Search by college name..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full md:flex-grow p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
          <select name="city" value={filters.city} onChange={handleFilterChange} className="w-full md:w-auto p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500">
            {filterOptions.cities.map(city => <option key={city} value={city}>{city}</option>)}
          </select>
          <select name="course" value={filters.course} onChange={handleFilterChange} className="w-full md:w-auto p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500">
            {filterOptions.courses.map(course => <option key={course} value={course}>{course}</option>)}
          </select>
          <select name="duration" value={filters.duration} onChange={handleFilterChange} className="w-full md:w-auto p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500">
            {filterOptions.durations.map(duration => <option key={duration} value={duration}>{duration === 'All' ? 'All Durations' : `${duration} Years`}</option>)}
          </select>
        </div>

        {/* College Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredColleges.length > 0 ? (
            filteredColleges.map((college) => <CollegeCard key={college.id} college={college} />)
          ) : (
            <div className="col-span-full text-center text-gray-500 text-xl py-16">
              <p className="text-3xl mb-4">😞</p>
              <p>No colleges found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TopCollegesUP;