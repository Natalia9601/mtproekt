document.addEventListener("DOMContentLoaded", () => {
  const CAR_MODELS_BY_MAKE = {
    Acura: [
      "Acura ILX 2012–2022 рр.",
      "Acura MDX 2001–2006 рр.",
      "Acura MDX 2007–2013 рр.",
      "Acura MDX 2013–2020 рр.",
      "Acura MDX 2021– рр.",
      "Acura RDX 2006–2012 рр.",
      "Acura RDX 2012–2018 рр.",
      "Acura RDX 2018– рр.",
      "Acura RL / RLX",
      "Acura TL 2004–2008 рр.",
      "Acura TL 2009–2014 рр.",
      "Acura TLX 2014–2020 рр.",
      "Acura TLX 2020– рр.",
      "Acura TSX 2003–2008 рр.",
      "Acura TSX 2008–2014 рр.",
      "Acura ZDX 2009–2013 рр.",
      "Acura ZDX 2024– рр.",
    ],
    Audi: [
      "Audi 80 (1978–1986 рр.)",
      "Audi 80/90 (1987–1996 рр.)",
      "Audi 100 C3 (1982–1991 рр.)",
      "Audi 100 C4 (1990–1994 рр.)",
      "Audi A1 (2010–2018 рр.)",
      "Audi A2 (1999–2005 рр.)",
      "Audi A3 (1996–2003 рр.)",
      "Audi A3 (2003–2012 рр.)",
      "Audi A3 (2012–2020 рр.)",
      "Audi A3 (2020– рр.)",
      "Audi A4 B5 (1994–2001 рр.)",
      "Audi A4 B6 (2000–2004 рр.)",
      "Audi A4 B7 (2004–2008 рр.)",
      "Audi A4 B8 (2007–2015 рр.)",
      "Audi A4 B9 (2015–2024 рр.)",
      "Audi A4 B10 (2024– рр.)",
      "Audi A5 (2007–2015 рр.)",
      "Audi A5 (2016–2025 рр.)",
      "Audi A5 (2024– рр.)",
      "Audi A6 C4 (1994–1997 рр.)",
      "Audi A6 C5 (1997–2001 рр.)",
      "Audi A6 C5 (2001–2004 рр.)",
      "Audi A6 C6 (2004–2011 рр.)",
      "Audi A6 C7 (2011–2018 рр.)",
      "Audi A6 C8 (2018–2025 рр.)",
      "Audi A6 C9 (2025– рр.)",
      "Audi A7 (2010–2018 рр.)",
      "Audi A7 (2018– рр.)",
      "Audi A8 (1994–2002 рр.)",
      "Audi A8 (2002–2009 рр.)",
      "Audi A8 (2010–2018 рр.)",
      "Audi A8 (2018– рр.)",
      "Audi R8 (2006–2015 рр.)",
      "Audi R8 (2015– рр.)",
      "Audi Q2 (2016– рр.)",
      "Audi Q3 (2011–2019 рр.)",
      "Audi Q3 (2019–2025 рр.)",
      "Audi Q3 (2025– рр.)",
      "Audi Q4 e-Tron (2021– рр.)",
      "Audi Q5 (2008–2017 рр.)",
      "Audi Q5 (2017–2025 рр.)",
      "Audi Q5 (2024– рр.)",
      "Audi Q6 (2022– рр.)",
      "Audi Q6 e-Tron (2024– рр.)",
      "Audi Q7 (2005–2015 рр.)",
      "Audi Q7 (2015–2026 рр.)",
      "Audi Q7 (2026– рр.)",
      "Audi Q8 (2018– рр.)",
      "Audi Q8 e-Tron/Q8 e-tron Sportback (2018–2025 рр.)",
      "Audi Q9 (2026– рр.)",
      "Audi e-Tron (2018–2022 рр.)",
      "Audi E7X (2026– рр.)",
      "Audi TT (1998–2006 рр.)",
      "Audi TT (2006–2014 рр.)",
      "Audi TT (2014–2023 рр.)",
    ],
    BMW: [
      "BMW 1 серія E81/E82/E87/E88 (2004–2011 рр.)",
      "BMW 1 серія F20/F21 (2011–2019 рр.)",
      "BMW 1 серія F40 (2019–2024 рр.)",
      "BMW 2 серія F22/F23 (2014–2021 рр.)",
      "BMW 2 серія G42 (2021– рр.)",
      "BMW 2 серія Active Tourer F45/F46 (2014–2021 рр.)",
      "BMW 2 серія Active Tourer U06 (2021– рр.)",
      "BMW 2 серія Gran Coupe F44 (2020–2024 рр.)",
      "BMW 3 серія E30 (1982–1994 рр.)",
      "BMW 3 серія E36 (1990–2000 рр.)",
      "BMW 3 серія E46 (1998–2006 рр.)",
      "BMW 3 серія E90/E91 (2005–2011 рр.)",
      "BMW 3 серія E92/E93 (2006–2013 рр.)",
      "BMW 3 серія F30/F31 (2012–2019 рр.)",
      "BMW 3 серія F34 (2013–2020 рр.)",
      "BMW 3 серія G20/G21 (2018– рр.)",
      "BMW 4 серія F32/F33/F36 (2012–2020 рр.)",
      "BMW 4 серія G22/23/26 (2020– рр.)",
      "BMW 5 серія E34 (1988–1995 рр.)",
      "BMW 5 серія E39 (1996–2003 рр.)",
      "BMW 5 серія E60/E61 (2003–2010 рр.)",
      "BMW 5 серія F07 (2009–2017 рр.)",
      "BMW 5 серія F10/F11 (2010–2016 рр.)",
      "BMW 5 серія G30/G31 (2017–2023 рр.)",
      "BMW 5 / i5 серія G60/G60E/G61 (2023– рр.)",
      "BMW 6 серія E63/E64 (2003–2010 рр.)",
      "BMW 6 серія F12/F13/F06 (2011–2018 рр.)",
      "BMW 6 серія G32 (2017– рр.)",
      "BMW 7 серія E38 (1994–2001 рр.)",
      "BMW 7 серія E65/66 (2001–2008 рр.)",
      "BMW 7 серія F01/F02 (2008–2015 рр.)",
      "BMW 7 серія G11/G12 (2015–2022 рр.)",
      "BMW 7 серія G70/G71 (2022– рр.)",
      "BMW 8 серія G14/G15/G16 (2018– рр.)",
      "BMW i3 (2013–2022 рр.)",
      "BMW i8 (2014–2020 рр.)",
      "BMW iX (I20) (2022– рр.)",
      "BMW iX3 NA5 (2025– рр.)",
      "BMW X1 E84 (2009–2015 рр.)",
      "BMW X1 F48 (2015–2022 рр.)",
      "BMW X1/iX1 (U11) (2022– рр.)",
      "BMW X2 F39 (2018–2023 рр.)",
      "BMW X2 U10 (2023– рр.)",
      "BMW X3 E83 (2003–2010 рр.)",
      "BMW X3 F25 (2011–2018 рр.)",
      "BMW X3 G01 (2018– рр.)",
      "BMW X3 G45 (2024– рр.)",
      "BMW X4 F26 (2014–2018 рр.)",
      "BMW X4 G02 (2018– рр.)",
      "BMW X5 E53 (1999–2006 рр.)",
      "BMW X5 E70 (2007–2013 рр.)",
      "BMW X5 F15 (2013–2018 рр.)",
      "BMW X5 G05 (2019–2026 рр.)",
      "BMW X5 G65 (2027– рр.)",
      "BMW X6 E71 (2008–2014 рр.)",
      "BMW X6 F16 (2014–2019 рр.)",
      "BMW X6 G06 (2019–2027 рр.)",
      "BMW X6 G66 (2027– рр.)",
      "BMW X7 G07 (2019– рр.)",
      "BMW X7 G67 (2027– рр.)",
      "BMW XM G09 (2022– рр.)",
      "BMW Z3 (1996–1999 рр.)",
      "BMW Z3 (1999–2002 рр.)",
      "BMW Z4 (E85) (2002–2008 рр.)",
      "BMW Z4 (E89) (2009–2016 рр.)",
      "BMW Z4 (G29) (2018– рр.)",
    ],
    Bentley: [
      "Bentley Bentayga 2015–2025 рр.",
      "Bentley Continental GT 2003–2011 рр.",
      "Bentley Continental GT 2011–2018 рр.",
      "Bentley Continental GT 2018–2024 рр.",
      "Bentley Flying Spur 2005–2013 рр.",
      "Bentley Mulsanne 2010–2020 рр.",
    ],
    Buick: [
      "Buick Enclave 2007–2012 рр.",
      "Buick Encore 2013–2019 рр.",
      "Buick Encore 2019– рр.",
      "Buick Envision 2014–2020 рр.",
      "Buick Envision 2020– рр.",
      "Buick GL8 2017–2022 рр.",
      "Buick Lacrosse 2017–2023 рр.",
      "Buick Regal 2008–2017 рр.",
      "Buick Regal 2017– рр.",
      "Buick Verano 2016–2021 рр.",
    ],
    BYD: [
      "BYD Atto 2/Yuan Up 2024– рр.",
      "BYD Atto 3 2021– рр.",
      "BYD Atto 3 Evo/Yuan Plus 2025– рр.",
      "BYD Dolphin 2025– рр.",
      "BYD E5",
      "BYD E6 2011– рр.",
      "BYD F0 2008–2014 рр.",
      "BYD F3 2005–2013 рр.",
      "BYD F3 2013–2015 рр.",
      "BYD Han 2020– рр.",
      "BYD Leopard 3 2024– рр.",
      "BYD Leopard 8",
      "BYD Qin Plus DM-i 2021– рр.",
      "BYD S6 2010–2016 рр.",
      "BYD Sea Lion 05 2025– рр.",
      "BYD Sea Lion 06 2025– рр.",
      "BYD Sea Lion 07 2024– рр.",
      "BYD Seagull 2023– рр.",
      "BYD Song L DM-i 2024– рр.",
      "BYD Song L EV 2023– рр.",
      "BYD Song Plus EV/Seal U 2020– рр.",
      "BYD Tang 2018–2025 рр.",
      "BYD Tang 2025– рр.",
      "BYD Tang L 2025– рр.",
      "BYD Yangwang U8 2023– рр.",
      "BYD Yuan 2021– рр.",
    ],
    Changan: [
      "Changan CS35 2012–2022 рр.",
      "Changan Eado 2012– рр.",
      "Changan Kaicene F70 2019–2023 рр.",
      "Changan Qiyuan Q07 2025– рр.",
      "Changan S05 (Deepal S05) 2024– рр.",
      "Changan S7 (Deepal S07) 2023– рр.",
      "Changan UNI-T 2020– рр.",
      "Changan UNI-Z 2022– рр.",
    ],
    Cadillac: [
      "Cadillac ATS 2012–2019 рр.",
      "Cadillac CT5 2019– рр.",
      "Cadillac CTS 2007–2014 рр.",
      "Cadillac CTS 2013–2019 рр.",
      "Cadillac ELR 2013–2016 рр.",
      "Cadillac Escalade 2002–2006 рр.",
      "Cadillac Escalade 2007–2014 рр.",
      "Cadillac Escalade 2014–2020 рр.",
      "Cadillac Escalade 2020– рр.",
      "Cadillac SRX 2004–2009 рр.",
      "Cadillac SRX 2010–2016 рр.",
      "Cadillac XT4 2018– рр.",
      "Cadillac XT5 2016– рр.",
      "Cadillac XT6 2019– рр.",
    ],
    Chery: [
      "Chery A13 (2008–2019 рр.)",
      "Chery Amulet (2003–2014 рр.)",
      "Chery Beat (2009–2015 рр.)",
      "Chery Crosseaster (2006– рр.)",
      "Chery E5 (2011–2016 рр.)",
      "Chery Eastar (2003–2011 рр.)",
      "Chery Elara/Alia/Fora/A5 (2006– рр.)",
      "Chery Himla (2025– рр.)",
      "ICar V23",
      "Jaecoo J5 (2025– рр.)",
      "Jaecoo J7 (2023– рр.)",
      "Jaecoo J8 (2023– рр.)",
      "Chery Jaggi (2006–2010 рр.)",
      "Chery Kimo (2007–2015 рр.)",
      "Chery Lynk & Co 01 (CX11) (2017– рр.)",
      "Chery M11 (2008– рр.)",
      "Chery Omoda 5 (2022– рр.)",
      "Chery Omoda 9 (2022– рр.)",
      "Chery Omoda E5/FX EV (2023– рр.)",
      "Chery QQ (2003–2022 рр.)",
      "Chery Taxim (2007–2011 рр.)",
      "Chery Tiggo 1 (2005–2016 рр.)",
      "Chery Tiggo 2 (2014– рр.)",
      "Chery Tiggo 3 (2005– рр.)",
      "Chery Tiggo 4 (2017– рр.)",
      "Chery Tiggo 5 (2013– рр.)",
      "Chery Tiggo 7 (2016–2019 рр.)",
      "Chery Tiggo 7 (2020– рр.)",
      "Chery Tiggo 8 (2017– рр.)",
      "Chery Tiggo 9 (2024– рр.)",
    ],
    Chevrolet: [
      "Chevrolet Aveo T200 (2002–2008 рр.)",
      "Chevrolet Aveo T250 (2005–2011 рр.)",
      "Chevrolet Aveo T300 (2011–2020 рр.)",
      "Chevrolet Bel Air (1961–1964 рр.)",
      "Chevrolet Blazer (1995–2005 рр.)",
      "Chevrolet Blazer (2018–2023 рр.)",
      "Chevrolet Blazer EV (2024– рр.)",
      "Chevrolet Bolt (2016–2023 рр.)",
      "Chevrolet Camaro (2009–2015 рр.)",
      "Chevrolet Camaro (2015– рр.)",
      "Chevrolet Captiva (2006–2019 рр.)",
      "Chevrolet Cobalt (2012– рр.)",
      "Chevrolet Colorado (2012–2022 рр.)",
      "Chevrolet Corvette C4 (1983–1996 рр.)",
      "Chevrolet Corvette C5 (1997–2004 рр.)",
      "Chevrolet Corvette C6 (2005–2013 рр.)",
      "Chevrolet Corvette C7 (2013–2019 рр.)",
      "Chevrolet Corvette C8 (2019– рр.)",
      "Chevrolet Cruze (2009–2015 рр.)",
      "Chevrolet Cruze (2016–2019 рр.)",
      "Chevrolet Epica (2006–2014 рр.)",
      "Chevrolet Equinox (2009–2016 рр.)",
      "Chevrolet Equinox (2018–2025 рр.)",
      "Chevrolet Equinox (2025– рр.)",
      "Chevrolet Evanda (2000–2006 рр.)",
      "Chevrolet Express (2003– рр.)",
      "Chevrolet HHR (2005–2011 рр.)",
      "Chevrolet Impala (1961–1964 рр.)",
      "Chevrolet Impala (2013–2020 рр.)",
      "Chevrolet Lacetti (2003–2024 рр.)",
      "Chevrolet Lanos (1998–2017 рр.)",
      "Chevrolet Malibu (2011–2018 рр.)",
      "Chevrolet Menlo (2021–2023 рр.)",
      "Chevrolet Niva (1998–2020 рр.)",
      "Chevrolet Orlando (2010–2018 рр.)",
      "Chevrolet Orlando (2018– рр.)",
      "Chevrolet Silverado (2007–2013 рр.)",
      "Chevrolet Silverado (2013–2019 рр.)",
      "Chevrolet Silverado (2019– рр.)",
      "Chevrolet Sonic (2011–2022 рр.)",
      "Chevrolet Spark (2004–2009 рр.)",
      "Chevrolet Spark (2009–2015 рр.)",
      "Chevrolet Spark (2015–2023 рр.)",
      "Chevrolet Suburban (2007–2014 рр.)",
      "Chevrolet Suburban (2014–2019 рр.)",
      "Chevrolet Suburban (2020– рр.)",
      "Chevrolet Tacuma/Rezzo (2000–2008 рр.)",
      "Chevrolet Tahoe (1995–1999 рр.)",
      "Chevrolet Tahoe (2007–2014 рр.)",
      "Chevrolet Tahoe (2014–2019 рр.)",
      "Chevrolet Tahoe (2020– рр.)",
      "Chevrolet Trailblazer (2002–2012 рр.)",
      "Chevrolet Trailblazer (2012–2019 рр.)",
      "Chevrolet Trailblazer (2020– рр.)",
      "Chevrolet Traverse (2017– рр.)",
      "Chevrolet Trax (2012–2023 рр.)",
      "Chevrolet Trax (2023– рр.)",
      "Chevrolet Volt (2010–2016 рр.)",
      "Chevrolet Volt (2016–2019 рр.)",
    ],
    Chrysler: [
      "Chrysler 200 I (2010–2014 рр.)",
      "Chrysler 200 II (2014–2017 рр.)",
      "Chrysler C300 (2004–2011 рр.)",
      "Chrysler C300 (2011–2023 рр.)",
      "Chrysler Pacifica (2004–2008 рр.)",
      "Chrysler Pacifica (2016– рр.)",
      "Chrysler PT Cruiser (2000–2010 рр.)",
      "Chrysler Sebring II (2001–2006 рр.)",
      "Chrysler Voyager (1996–2001 рр.)",
      "Chrysler Voyager (2001–2007 рр.)",
      "Chrysler Voyager (2008–2016 рр.)",
    ],
    Citroen: [
      "Citroen Berlingo (1996–2008 рр.)",
      "Citroen Berlingo (2008–2018 рр.)",
      "Citroen Berlingo/Multispace (2018– рр.)",
      "Citroen C-1 (2005–2014 рр.)",
      "Citroen C-1 (2014–2021 рр.)",
      "Citroen C-2 (2003–2009 рр.)",
      "Citroen C-3 (2002–2009 рр.)",
      "Citroen C-3 (2009–2016 рр.)",
      "Citroen C-3 (2016–2023 рр.)",
      "Citroen C3 IV (2024– рр.)",
      "Citroen C3 X/e-C3 (2022– рр.)",
      "Citroen C-3 Picasso (2010–2017 рр.)",
      "Citroen C-3 Aircross (2017–2024 рр.)",
      "Citroen C-3 Aircross (2024– рр.)",
      "Citroen C-4 (2004–2010 рр.)",
      "Citroen C-4 (2010–2018 рр.)",
      "Citroen C-4 (2020– рр.)",
      "Citroen C-4 Aircross (2012–2017 рр.)",
      "Citroen C4 X/e-C4 X (2022– рр.)",
      "Citroen C-4 Picasso (2006–2013 рр.)",
      "Citroen C-4 Picasso (2013–2022 рр.)",
      "Citroen C-5 (2001–2008 рр.)",
      "Citroen C-5 (2008–2017 рр.)",
      "Citroen C5 Aircross (2017–2025 рр.)",
      "Citroen C5 Aircross (2025– рр.)",
      "Citroen C5 X (2021– рр.)",
      "Citroen C-8 (2002–2014 рр.)",
      "Citroen C-Crosser (2007–2013 рр.)",
      "Citroen C-Elysee (2013–2022 рр.)",
      "Citroen C-Zero (2010–2020 рр.)",
      "Citroen Cactus (2014–2020 рр.)",
      "Citroen DS-3 (2009–2016 рр.)",
      "Citroen DS-4 (2010–2015 рр.)",
      "Citroen DS-5 (2011–2015 рр.)",
      "Citroen DS-7 (2017– рр.)",
      "Citroen DS-9 (2020– рр.)",
      "Citroen Jumper (1995–2006 рр.)",
      "Citroen Jumper (2007–2025 рр.)",
      "Citroen Jumpy (1996–2007 рр.)",
      "Citroen Jumpy (2007–2017 рр.)",
      "Citroen Jumpy/Dispatch (2017– рр.)",
      "Citroen Nemo (2007–2017 рр.)",
      "Citroen Saxo (1996–2023 рр.)",
      "Citroen SpaceTourer (2016– рр.)",
      "Citroen Xantia (1997–2000 рр.)",
      "Citroen Xsara II (2000–2006 рр.)",
      "Citroen Xsara Picasso (1999–2012 рр.)",
    ],
    Cupra: ["Cupra Born (2021– рр.)", "Cupra Formentor (2020– рр.)"],
    DAF: [
      "DAF 95XF (1997–2002 рр.)",
      "DAF CF (2000–2013 рр.)",
      "DAF CF (2013–2017 рр.)",
      "DAF CF (2017– рр.)",
      "DAF XF95 (2002–2006 рр.)",
      "DAF XF105 (2005–2013 рр.)",
      "DAF XF106 (2013–2017 рр.)",
      "DAF XF (2017–2021 рр.)",
      "DAF XG (2021– рр.)",
    ],
    Dacia: [
      "Dacia Bigster (2024– рр.)",
      "Dacia Dokker (2013–2022 рр.)",
      "Dacia Duster (2008–2018 рр.)",
      "Dacia Duster (2018–2024 рр.)",
      "Dacia Duster (2024– рр.)",
      "Dacia Jogger (2022– рр.)",
      "Dacia Lodgy (2012–2022 рр.)",
      "Dacia Logan I (2005–2008 рр.)",
      "Dacia Logan I (2008–2012 рр.)",
      "Dacia Logan II (2013–2022 рр.)",
      "Dacia Logan III (2020– рр.)",
      "Dacia Logan MCV (2004–2014 рр.)",
      "Dacia Logan MCV (2013–2020 рр.)",
      "Dacia Sandero (2007–2013 рр.)",
      "Dacia Sandero (2013–2020 рр.)",
      "Dacia Sandero (2021– рр.)",
      "Dacia Spring (2021– рр.)",
    ],
    Daewoo: [
      "Daewoo Gentra (2013– рр.)",
      "Daewoo Lanos (1998–2017 рр.)",
      "Daewoo Matiz (1998–2008 рр.)",
      "Daewoo Matiz (2009–2015 рр.)",
      "Daewoo Nexia (1995–2016 рр.)",
      "Daewoo Novus",
      "Daewoo Nubira (1997–1999 рр.)",
      "Daewoo Nubira (1999–2003 рр.)",
    ],
    Daihatsu: [
      "Daihatsu Materia (2006–2012 рр.)",
      "Daihatsu Sirion (2005–2015 рр.)",
      "Daihatsu Terios (1997–2005 рр.)",
      "Daihatsu Terios (2006–2017 рр.)",
    ],
    Dodge: [
      "Dodge Avenger (2007–2014 рр.)",
      "Dodge Caliber (2006–2011 рр.)",
      "Dodge Challenger (2008–2023 рр.)",
      "Dodge Charger (1968–1970 рр.)",
      "Dodge Charger (2005–2010 рр.)",
      "Dodge Charger (2010–2023 рр.)",
      "Dodge Dart (2012–2017 рр.)",
      "Dodge Durango (2004–2009 рр.)",
      "Dodge Durango (2010– рр.)",
      "Dodge Grand Caravan V (2008–2020 рр.)",
      "Dodge Journey (2008–2020 рр.)",
      "Dodge Nitro (2006–2011 рр.)",
      "Dodge RAM BR/BE (1994–2002 рр.)",
      "Dodge RAM DR/DH/D1/DC/DM (2002–2009 рр.)",
      "Dodge RAM DS/DJ/D2 (2009–2024 рр.)",
      "Dodge RAM DT (2018– рр.)",
      "Dodge Stratus (2000–2006 рр.)",
      "Dodge Viper (1996–2002 рр.)",
      "Dodge Viper (2003–2006 рр.)",
      "Dodge Viper (2008–2010 рр.)",
    ],
    Fiat: [
      "Fiat 500/500L 2013–2022 рр.",
      "Fiat 500X 2014–2024 рр.",
      "Fiat 600/600e 2023– рр.",
      "Fiat Albea 2002–2012 рр.",
      "Fiat Bravo 2008–2016 рр.",
      "Fiat Croma 2005–2010 рр.",
      "Fiat Doblo I 2001–2005 рр.",
      "Fiat Doblo I 2005–2010 рр.",
      "Fiat Doblo II 2010–2022 рр.",
      "Fiat Doblo III 2023– рр.",
      "Fiat Ducato 1995–2006 рр.",
      "Fiat Ducato 2006–2025 рр.",
      "Fiat Fiorino/Qubo 2008–2024 рр.",
      "Fiat Freemont 2011–2016 рр.",
      "Fiat Fullback 2016– рр.",
      "Fiat Idea 2003–2016 рр.",
      "Fiat Linea 2006–2018 рр.",
      "Fiat Marea 1996–2007 рр.",
      "Fiat Palio 1996–2011 рр.",
      "Fiat Panda 2003–2011 рр.",
      "Fiat Panda 2011–2023 рр.",
      "Fiat Punto 1999–2006 рр.",
      "Fiat Punto Grande/EVO 2006–2018 рр.",
      "Fiat Sahin 1987–2002 рр.",
      "Fiat Scudo 1996–2007 рр.",
      "Fiat Scudo 2007–2015 рр.",
      "Fiat Scudo 2022– рр.",
      "Fiat Sedici 2006–2014 рр.",
      "Fiat Siena 1996–2016 рр.",
      "Fiat Stilo 2001–2007 рр.",
      "Fiat Talento 2016– рр.",
      "Fiat Tempra 1990–1996 рр.",
      "Fiat Tipo 1988–2000 рр.",
      "Fiat Tipo 2016– рр.",
      "Fiat Tipo Cross 2021– рр.",
      "Fiat Titano 2024– рр.",
    ],
    Ford: [
      "Ford B-Max 2012–2017 рр.",
      "Ford Bronco 2021– рр.",
      "Ford Bronco Sport 2020– рр.",
      "Ford C-Max 2004–2010 рр.",
      "Ford C-Max/Grand C-Max 2010–2019 рр.",
      "Ford Connect 2002–2006 рр.",
      "Ford Connect 2006–2009 рр.",
      "Ford Connect 2010–2013 рр.",
      "Ford Connect 2014–2021 рр.",
      "Ford Connect 2021– рр.",
      "Ford Courier 2014–2023 рр.",
      "Ford Courier 2023– рр.",
      "Ford Custom 2013–2022 рр.",
      "Ford Custom 2023– рр.",
      "Ford Galaxy 1995–2006 рр.",
      "Ford Galaxy 2007–2015 рр.",
      "Ford Galaxy 2015– рр.",
      "Ford Ecosport 2013–2022 рр.",
      "Ford Edge 2006–2014 рр.",
      "Ford Edge 2014–2024 рр.",
      "Ford Escape 2008–2013 рр.",
      "Ford Escort 1995–2000 рр.",
      "Ford Explorer 2001–2005 рр.",
      "Ford Explorer 2011–2019 рр.",
      "Ford Explorer 2019– рр.",
      "Ford Expedition 2007–2017 рр.",
      "Ford Expedition 2017–2024 рр.",
      "Ford F-150 2014–2021 рр.",
      "Ford F-150 2020– рр.",
      "Ford F-150 Lightning 2022– рр.",
      "Ford F-MAX 2018–2023 рр.",
      "Ford Focus I 1998–2005 рр.",
      "Ford Focus II 2005–2008 рр.",
      "Ford Focus II 2008–2011 рр.",
      "Ford Focus III 2011–2017 рр.",
      "Ford Focus IV 2018– рр.",
      "Ford Fiesta 1995–2001 рр.",
      "Ford Fiesta 2002–2008 рр.",
      "Ford Fiesta 2008–2017 рр.",
      "Ford Fiesta 2017– рр.",
      "Ford Fusion 2002–2012 рр.",
      "Ford Fusion 2012–2020 рр.",
      "Ford Flex 2009–2019 рр.",
      "Ford GT 2003–2006 рр.",
      "Ford Ka 1996–2008 рр.",
      "Ford Ka 2008–2016 рр.",
      "Ford Ka 2016– рр.",
      "Ford Kuga 2008–2013 рр.",
      "Ford Kuga/Escape 2013–2019 рр.",
      "Ford Kuga/Escape 2019– рр.",
      "Ford Maverick 2000–2007 рр.",
      "Ford Maverick 2021– рр.",
      "Ford Mondeo 1996–2001 рр.",
      "Ford Mondeo 2000–2007 рр.",
      "Ford Mondeo 2008–2014 рр.",
      "Ford Mondeo 2014–2022 рр.",
      "Ford Mustang 2005–2014 рр.",
      "Ford Mustang 2015–2023 рр.",
      "Ford Mustang 2024– рр.",
      "Ford Mustang E-mach 2020– рр.",
      "Ford Puma 2019– рр.",
      "Ford Ranger 2002–2006 рр.",
      "Ford Ranger 2007–2011 рр.",
      "Ford Ranger 2011–2022 рр.",
      "Ford Ranger 2022– рр.",
      "Ford Taurus 2010–2019 рр.",
      "Ford Taurus 2015– рр.",
      "Ford Transit 1986–1991 рр.",
      "Ford Transit 1991–2000 рр.",
      "Ford Transit 2000–2014 рр.",
      "Ford Transit 2014– рр.",
      "Ford S-Max 2007–2014 рр.",
      "Ford S-Max 2015– рр.",
      "Ford Scorpio 1994–1998 рр.",
    ],
    Geely: [
      "Geely Boyue/Atlas 2022– рр.",
      "Geely Binyue/Coolray 2018– рр.",
      "Geely CK-1 2005–2008 рр.",
      "Geely CK-2 2008–2016 рр.",
      "Geely GC-5 2010–2015 рр.",
      "Geely GC-6 2014–2020 рр.",
      "Geely GC-7 2012– рр.",
      "Geely Emgrand EC7 2009– рр.",
      "Geely Emgrand EC8",
      "Geely Emgrand X7 2011– рр.",
      "Geely FC 2006–2011 рр.",
      "Geely LC Cross 2008–2016 рр.",
      "Geely MK 2006–2014 рр.",
      "Geely MK Cross 2010–2016 рр.",
      "Geely SL 2011– рр.",
    ],
    "Great Wall": [
      "Great Wall Pegasus 2003–2008 рр.",
      "Great Wall Wingle 5 2010– рр.",
      "Great Wall Wingle 6 2014– рр.",
      "Great Wall Wingle 7 2018– рр.",
      "Great Wall Haval H2 2014–2021 рр.",
      "Great Wall Haval H5 2010– рр.",
      "Great Wall Haval M4 2012–2021 рр.",
      "Great Wall Haval H6 2011– рр.",
      "Great Wall Haval H6 II 2017– рр.",
      "Great Wall Haval H6 III 2020– рр.",
      "Great Wall Haval H9 2017– рр.",
      "Great Wall Voleex C30 2010–2016 рр.",
      "Great Wall Haval F7 2018–2024 рр.",
      "Great Wall Haval/Hover H3 2005–2013 рр.",
      "Great Wall Safe 2002–2009 рр.",
      "Great Wall Haval Jolion 2020– рр.",
    ],
    Honda: [
      "Honda Accord V 1997–2002 рр.",
      "Honda Accord VII 2002–2007 рр.",
      "Honda Accord VIII 2008–2012 рр.",
      "Honda Accord IX 2013–2017 рр.",
      "Honda Accord X 2017–2022 рр.",
      "Honda Accord XI 2022– рр.",
      "Honda BR-V 2021– рр.",
      "Honda CR-V 1996–2001 рр.",
      "Honda CR-V 2001–2006 рр.",
      "Honda CR-V 2007–2011 рр.",
      "Honda CR-V 2012–2016 рр.",
      "Honda CR-V 2017–2022 рр.",
      "Honda CR-V 2022– рр.",
      "Honda CR-Z",
      "Honda City 2002–2008 рр.",
      "Honda City 2008–2013 рр.",
      "Honda City 2014–2020 рр.",
      "Honda City 2021– рр.",
      "Honda Civic 1991–1995 рр.",
      "Honda Civic 1995–2001 рр.",
      "Honda Civic Sedan VII 2001–2006 рр.",
      "Honda Civic Sedan VIII 2006–2011 рр.",
      "Honda Civic HB 2006–2012 рр.",
      "Honda Civic HB 2012–2020 рр.",
      "Honda Civic HB 2021– рр.",
      "Honda Civic Sedan IX 2011–2016 рр.",
      "Honda Civic Sedan X 2016–2021 рр.",
      "Honda Civic Sedan 2021– рр.",
      "Honda Clarity 2016– рр.",
      "Honda Crosstour 2009–2015 рр.",
      "Honda Element 2003–2011 рр.",
      "Honda eNP1 2022– рр.",
      "Honda eNP2",
      "Honda eNS1 2022– рр.",
      "Honda eNS2",
      "Honda HR-V 1998–2006 рр.",
      "Honda HR-V 2014–2021 рр.",
      "Honda HR-V 2021– рр.",
      "Honda FR-V 2004–2009 рр.",
      "Honda FIT/Jazz 2002–2008 рр.",
      "Honda FIT/Jazz 2009–2013 рр.",
      "Honda FIT/Jazz 2014–2020 рр.",
      "Honda FIT/Jazz 2020– рр.",
      "Honda Insight II 2009–2014 рр.",
      "Honda Insight III 2018–2022 рр.",
      "Honda Legend 2004–2012 рр.",
      "Honda M-NV 2020– рр.",
      "Honda X-NV/Ciimo X-NV 2019– рр.",
      "Honda Odyssey 2010–2017 рр.",
      "Honda Odyssey 2017– рр.",
      "Honda Passport 1998–2002 рр.",
      "Honda Passport 2018–2025 рр.",
      "Honda Pilot 2002–2008 рр.",
      "Honda Pilot 2008–2015 рр.",
      "Honda Pilot 2015–2022 рр.",
      "Honda Pilot 2022– рр.",
      "Honda Prelude 1992–1996 рр.",
      "Honda Prologue 2024– рр.",
      "Honda Ridgeline 2016– рр.",
      "Honda Stream 2000–2006 рр.",
      "Honda UR-V 2016– рр.",
      "Honda ZR-V 2022– рр.",
      "Honda XR-V 2022– рр.",
    ],
    Hyundai: [
      "Hyundai Accent 2011–2017 рр.",
      "Hyundai Elantra 2011–2016 рр.",
      "Hyundai Elantra 2016–2020 рр.",
      "Hyundai I-10 2008–2013 рр.",
      "Hyundai I-10 2014–2017 рр.",
      "Hyundai I-10 2017–2020 рр.",
      "Hyundai I-10 2020– рр.",
      "Hyundai I-20 2008–2012 рр.",
      "Hyundai I-20 2012–2014 рр.",
      "Hyundai I-20 2014–2020 рр.",
      "Hyundai I-20 2020– рр.",
      "Hyundai I-30 2007–2011 рр.",
      "Hyundai I-30 2012–2017 рр.",
      "Hyundai I-30 2017– рр.",
      "Hyundai I-40 2011–2019 рр.",
      "Hyundai IX-20 2010–2019 рр.",
      "Hyundai IX-35 2010–2015 рр.",
      "Hyundai Santa Fe 2012–2018 рр.",
      "Hyundai Tucson 2015–2020 рр.",
    ],
    Infiniti: [
      "Infiniti EX 2007–2013 рр.",
      "Infiniti FX 2003–2008 рр.",
      "Infiniti FX 2008–2012 рр.",
      "Infiniti G35 (V35/CV35) 2003–2007 рр.",
      "Infiniti G25/G35/37 (V36/CV36) 2006–2015 рр.",
      "Infiniti JX 2012–2013 рр.",
      "Infiniti Q30 2015–2024 рр.",
      "Infiniti Q50/Q60 2013–2024 рр.",
      "Infiniti Q70/M-series 2010–2019 рр.",
      "Infiniti M35/37/45 2003–2014 рр.",
      "Infiniti QX30 2017– рр.",
      "Infiniti QX50 2007–2013 рр.",
      "Infiniti QX50 2013–2017 рр.",
      "Infiniti QX50 2018– рр.",
      "Infiniti QX55 2021– рр.",
      "Infiniti QX56 2004–2010 рр.",
      "Infiniti QX56 2010–2013 рр.",
      "Infiniti QX60 2016–2021 рр.",
      "Infiniti QX60 2022– рр.",
      "Infiniti QX70 2013–2019 рр.",
      "Infiniti QX80 2013–2024 рр.",
    ],
    Jeep: [
      "Jeep Avenger 2023– рр.",
      "Jeep Commander 2005–2010 рр.",
      "Jeep Compass 2006–2016 рр.",
      "Jeep Compass 2016– рр.",
      "Jeep Compass 2025– рр.",
      "Jeep Cherokee XJ 1984–2001 рр.",
      "Jeep Cherokee/Liberty 2002–2007 рр.",
      "Jeep Cherokee/Liberty 2007–2013 рр.",
      "Jeep Cherokee KL 2013– рр.",
      "Jeep Grand Cherokee ZJ 1993–1998 рр.",
      "Jeep Grand Cherokee WJ 1999–2004 рр.",
      "Jeep Grand Cherokee WK 2004–2010 рр.",
      "Jeep Grand Cherokee WK2 2010–2021 рр.",
      "Jeep Grand Cherokee WL 2021– рр.",
      "Jeep Grand Commander 2018–2022 рр.",
      "Jeep Patriot 2007–2016 рр.",
      "Jeep Renegade 2014– рр.",
      "Jeep Wagoneer 2021– рр.",
      "Jeep Wrangler 2007–2017 рр.",
      "Jeep Wrangler 2018– рр.",
    ],
    KIA: [
      "Kia Cadenza 2009–2016 рр.",
      "Kia Cadenza 2016– рр.",
      "Kia Carens 1999–2012 рр.",
      "Kia Carens 2012– рр.",
      "Kia Carnival 2002–2013 рр.",
      "Kia Carnival 2014–2020 рр.",
      "Kia Carnival 2021– рр.",
      "Kia Ceed 2007–2012 рр.",
      "Kia Ceed 2012–2018 рр.",
      "Kia Ceed 2018– рр.",
      "Kia Cerato 1 2004–2009 рр.",
      "Kia Cerato 2 2010–2013 рр.",
      "Kia Cerato 3 2013–2018 рр.",
      "Kia Cerato 4 2019– рр.",
      "Kia Clarus 1996–2001 рр.",
      "Kia EV3",
      "Kia EV4",
      "Kia EV5",
      "Kia EV6 2021– рр.",
      "KIA EV9",
      "Kia Forte 2008–2024 рр.",
      "Kia Magentis 2000–2005 рр.",
      "Kia Magentis 2006–2012 рр.",
      "Kia Mohave 2008–2016 рр.",
      "Kia Niro 2016–2021 рр.",
      "Kia Niro 2022– рр.",
      "Kia Opirus 2003–2010 рр.",
      "Kia Optima 2010–2016 рр.",
      "Kia Optima 2016– рр.",
      "Kia Picanto 2004–2011 рр.",
      "Kia Picanto 2011–2016 рр.",
      "Kia Picanto 2016– рр.",
      "Kia PV5 2025– рр.",
      "Kia Rio 2000–2005 рр.",
      "Kia Rio 2005–2011 рр.",
      "Kia Rio 2012–2017 рр.",
      "Kia Rio 2017– рр.",
      "Kia Sedona 2014–2020 рр.",
      "Kia Sephia 1993–1998 рр.",
      "Kia Shuma 1998–2001 рр.",
      "Kia Sorento I BL 2002–2009 рр.",
      "Kia Sorento II XM 2009–2014 рр.",
      "Kia Sorento III UM 2014–2020 рр.",
      "Kia Sorento IV MQ4 2020– рр.",
      "Kia Soul I 2008–2013 рр.",
      "Kia Soul II 2013–2018 рр.",
      "Kia Soul III 2019– рр.",
      "Kia Spectra 2000–2011 рр.",
      "Kia Sportage 1994–2004 рр.",
      "Kia Sportage 2004–2010 рр.",
      "Kia Sportage 2010–2015 рр.",
      "Kia Sportage 2015–2021 рр.",
      "Kia Sportage 2021– рр.",
      "Kia Stinger 2017–2023 рр.",
      "Kia Stonic 2017– рр.",
      "KIA Tasman 2025– рр.",
      "Kia Telluride 2019– рр.",
      "Kia Venga 2010–2019 рр.",
    ],
    "Lada / ВАЗ": [
      "Lada Granta 2011– рр.",
      "Lada Kalina 2004–2011 рр.",
      "Lada Kalina 2012–2018 рр.",
      "Lada Largus 2012– рр.",
      "Lada Niva та Urban 1977– рр.",
      "Lada Priora 2007–2018 рр.",
      "Lada Vesta 2015– рр.",
      "ВАЗ 2101 1970–1988 рр.",
      "ВАЗ 2123 Нива 1998–2002 рр.",
      "ВАЗ 2102 1971–1986 рр.",
      "ВАЗ 2103 1972–1984 рр.",
      "ВАЗ 2104 1984–2012 рр.",
      "ВАЗ 2105 1980–2010 рр.",
      "ВАЗ 2106 1976–2006 рр.",
      "ВАЗ 2107 1982–2012 рр.",
      "ВАЗ 2108-2109 1984–2011 рр.",
      "ВАЗ 2110-21115 1995–2015 рр.",
    ],
    Lancia: [],
    LandRover: [],
    Leapmotor: [],
    Leopaard: [],
    Lexus: [
      "Lexus CT200H 2011–2022 рр.",
      "Lexus GS 1998–2004 рр.",
      "Lexus GS 2005–2011 рр.",
      "Lexus GS 2011–2020 рр.",
      "Lexus GX470 2002–2009 рр.",
      "Lexus GX460 2009–2023 рр.",
      "Lexus GX550 2023– рр.",
      "Lexus ES 2001–2006 рр.",
      "Lexus ES 2006–2011 рр.",
      "Lexus ES 2012–2018 рр.",
      "Lexus ES 2018– рр.",
      "Lexus IS 1998–2005 рр.",
      "Lexus IS 2005–2013 рр.",
      "Lexus IS 2013– рр.",
      "Lexus LBX 2023– рр.",
      "Lexus LS 2001–2006 рр.",
      "Lexus LS 2007–2017 рр.",
      "Lexus LFA 2010–2013 рр.",
      "Lexus LX470 1998–2007 рр.",
      "Lexus LX570/450d 2008–2022 рр.",
      "Lexus LX 500d/600 2022– рр.",
      "Lexus NX 2014–2021 рр.",
      "Lexus NX 2022– рр.",
      "Lexus RC 200t 2014– рр.",
      "Lexus RX 1997–2002 рр.",
      "Lexus RX 2003–2009 рр.",
      "Lexus RX 2009–2015 рр.",
      "Lexus RX 2016–2022 рр.",
      "Lexus RX 2022– рр.",
      "Lexus RZ 2023– рр.",
      "Lexus UX 2018– рр.",
      "Lexus TX 2023– рр.",
    ],
    "Li Auto": [],
    Lifan: [],
    Ligier: [],
    Lincoln: [],
    Lotus: [],
    Lucid: [],
    Man: [],
    Maserati: [],
    Mazda: [
      "Mazda 2 2003–2007 рр.",
      "Mazda 2 2007–2014 рр.",
      "Mazda 2 2014–2022 рр.",
      "Mazda 3 2003–2009 рр.",
      "Mazda 3 2009–2013 рр.",
      "Mazda 3 2013–2019 рр.",
      "Mazda 3 2019– рр.",
      "Mazda 5 2005–2009 рр.",
      "Mazda 5 2010–2018 рр.",
      "Mazda 6 2003–2008 рр.",
      "Mazda 6 2008–2012 рр.",
      "Mazda 6 2012–2024 рр.",
      "Mazda 323 1977–2003 рр.",
      "Mazda 626 1979–2002 рр.",
      "Mazda CX-3 2015– рр.",
      "Mazda CX-4 2016– рр.",
      "Mazda CX-5 2012–2017 рр.",
      "Mazda CX-6e (EZ-60) 2025– рр.",
      "Mazda CX-5 2017–2025 рр.",
      "Mazda CX-5 2025– рр.",
      "Mazda CX-7 2006–2012 рр.",
      "Mazda CX-9 2007–2016 рр.",
      "Mazda CX-9 2017– рр.",
      "Mazda CX-30 2019– рр.",
      "Mazda CX-50 2022– рр.",
      "Mazda CX-60 2022– рр.",
      "Mazda CX-70 2024– рр.",
      "Mazda CX-80 2024– рр.",
      "Mazda CX-90 2023– рр.",
      "Mazda Bongo 2005–2018 рр.",
      "Mazda BT-50 2007–2012 рр.",
      "Mazda BT-50 2012– рр.",
      "Mazda MX-30",
      "Mazda MX-5 2014– рр.",
      "Mazda MPV 2006–2016 рр.",
      "Mazda Premacy 1999–2005 рр.",
      "Mazda RX-8 2003–2012 рр.",
    ],
    McLaren: [],
    MG: [
      "MG 3 2011–2024 рр.",
      "MG 3 2024– рр.",
      "MG 350 2010–2016 рр.",
      "MG 4 EV 2022– рр.",
      "MG 5 II 2020– рр.",
      "MG 550 2008–2014 рр.",
      "MG 6 2010– рр.",
      "MG One 2021– рр.",
      "MG ES5 2024– рр.",
      "MG S6 EV 2025– рр.",
      "MG HS 2018– рр.",
      "MG HS 2024– рр.",
      "MG ZS 2017–2024 рр.",
      "MG ZS 2024– рр.",
    ],
    "Mercedes-Benz": [
      "Mercedes-Benz C-Class W204 2007–2014 рр.",
      "Mercedes-Benz E-Class W212 2009–2016 рр.",
      "Mercedes-Benz Sprinter 2006–2018 рр.",
      "Mercedes-Benz Vito W639 2003–2014 рр.",
    ],
    Mini: [],
    Mitsubishi: [
      "Mitsubishi ASX 2010–2023 рр.",
      "Mitsubishi ASX 2023– рр.",
      "Mitsubishi Carisma 1995–2004 рр.",
      "Mitsubishi Colt 1992–1996 рр.",
      "Mitsubishi Colt 1996–2004 рр.",
      "Mitsubishi Colt 2004–2012 рр.",
      "Mitsubishi Eclipse Cross 2017– рр.",
      "Mitsubishi Galant 1992–1998 рр.",
      "Mitsubishi Galant 1997–2003 рр.",
      "Mitsubishi Galant 2003–2012 рр.",
      "Mitsubishi Grandis 2003–2011 рр.",
      "Mitsubishi i-MiEV 2009–2021 рр.",
      "Mitsubishi Lancer 9 2004–2008 рр.",
      "Mitsubishi Lancer X 2008– рр.",
      "Mitsubishi L200 1996–2006 рр.",
      "Mitsubishi L200 2006–2015 рр.",
      "Mitsubishi L200 2015–2024 рр.",
      "Mitsubishi L200 2024– рр.",
      "Mitsubishi L300 1986–2013 рр.",
      "Mitsubishi Outlander 2001–2006 рр.",
      "Mitsubishi Outlander 2006–2012 рр.",
      "Mitsubishi Outlander 2012–2021 рр.",
      "Mitsubishi Outlander 2021– рр.",
      "Mitsubishi Pajero Wagon III 1999–2006 рр.",
      "Mitsubishi Pajero Wagon IV 2006–2021 рр.",
      "Mitsubishi Pajero Sport 1996–2007 рр.",
      "Mitsubishi Pajero Sport 2008–2015 рр.",
      "Mitsubishi Pajero Sport 2015– рр.",
      "Mitsubishi Space Runner 1997–2002 рр.",
      "Mitsubishi Space Star 1998–2006 рр.",
      "Mitsubishi Space Star/Mirage 2012– рр.",
      "Mitsubishi Space Wagon 1998–2004 рр.",
    ],
    Москвич: [],
    Nissan: [
      "Nissan 350Z 2002–2009 рр.",
      "Nissan 370Z 2008–2021 рр.",
      "Nissan 400Z 2022– рр.",
      "Nissan Ariya 2022– рр.",
      "Nissan Armada 2003–2015 рр.",
      "Nissan Armada 2016–2024 рр.",
      "Nissan Armada 2025– рр.",
      "Nissan Altima 2006–2012 рр.",
      "Nissan Altima 2012–2018 рр.",
      "Nissan Altima 2018– рр.",
      "Nissan Almera N15 1995–2000 рр.",
      "Nissan Almera N16 2000–2006 рр.",
      "Nissan Almera B10 Classic 2006–2012 рр.",
      "Nissan Almera G11/G15 2012– рр.",
      "Nissan Almera N17 2012–2018 рр.",
      "Nissan Almera N18 2018– рр.",
      "Nissan GT-R 2008–2025 рр.",
      "Nissan Juke 2010–2019 рр.",
      "Nissan Juke 2020– рр.",
      "Nissan Kicks 2016– рр.",
      "Nissan Leaf 2010–2017 рр.",
      "Nissan Leaf 2017– рр.",
      "Nissan Interstar 2002–2010 рр.",
      "Nissan Interstar 2024– рр.",
      "Nissan Maxima 1995–2000 рр.",
      "Nissan Maxima 2000–2004 рр.",
      "Nissan Maxima 2008–2015 рр.",
      "Nissan Maxima 2015–2023 рр.",
      "Nissan Micra K11 1992–2002 рр.",
      "Nissan Micra K12 2003–2010 рр.",
      "Nissan Micra K13 2011–2016 рр.",
      "Nissan Micra K14 2016– рр.",
      "Nissan Murano 2002–2008 рр.",
      "Nissan Murano 2008–2014 рр.",
      "Nissan Murano 2014– рр.",
      "Nissan NP300 1999–2015 рр.",
      "Nissan Navara 2006–2015 рр.",
      "Nissan Navara/NP300 2016– рр.",
      "Nissan Note 2004–2012 рр.",
      "Nissan Note 2012–2020 рр.",
      "Nissan NV200 2009– рр.",
      "Nissan NV300/Primastar 2016– рр.",
      "Nissan NV400 2010–2024 рр.",
      "Nissan Qashqai 2007–2010 рр.",
      "Nissan Qashqai 2010–2014 рр.",
      "Nissan Qashqai 2014–2021 рр.",
      "Nissan Qashqai 2021– рр.",
      "Nissan Quest 2011–2017 рр.",
      "Nissan Patrol Y60 1988–1997 рр.",
      "Nissan Patrol Y61 1997–2011 рр.",
      "Nissan Patrol Y62 2010–2024 рр.",
      "Nissan Patrol Y63 2025– рр.",
      "Nissan Pathfinder 1996–2005 рр.",
      "Nissan Pathfinder R51 2005–2014 рр.",
      "Nissan Pathfinder R52 2012–2021 рр.",
      "Nissan Pathfinder R53 2021– рр.",
      "Nissan Primastar 2002–2014 рр.",
      "Nissan Primera P10 1990–1996 рр.",
      "Nissan Primera P11 1996–2002 рр.",
      "Nissan Primera P12 2002–2007 рр.",
      "Nissan Pulsar 2014– рр.",
      "Nissan Sentra 2012–2019 рр.",
      "Nissan Skyline 1998–2002 рр.",
      "Nissan Sunny 1990–1995 рр.",
      "Nissan Sunny N16 2001–2006 рр.",
      "Nissan Teana 2003–2008 рр.",
      "Nissan Teana 2008–2013 рр.",
      "Nissan Teana 2014– рр.",
      "Nissan Terrano R20 1993–2007 рр.",
      "Nissan Terrano 2014– рр.",
      "Nissan Tiida 2004–2011 рр.",
      "Nissan Tiida 2011–2014 рр.",
      "Nissan Titan 2004–2011 рр.",
      "Nissan X-trail T30 2002–2007 рр.",
      "Nissan X-trail T31 2007–2014 рр.",
      "Nissan X-trail T32/Rogue 2014–2021 рр.",
      "Nissan X-trail T33/Rogue 2022– рр.",
      "Nissan Xterra 2005–2015 рр.",
      "Nissan Z 2022– рр.",
      "Nissan Vanette 1995–2001 рр.",
      "Nissan Wingroad 1999–2005 рр.",
    ],
    Opel: [
      "Opel Ampera 2011–2016 рр.",
      "Opel Antara 2006–2017 рр.",
      "Opel Agila 2000–2007 рр.",
      "Opel Agila 2007–2015 рр.",
      "Opel Astra F 1991–1998 рр.",
      "Opel Astra G classic 1998–2012 рр.",
      "Opel Astra H 2004–2013 рр.",
      "Opel Astra J 2009–2015 рр.",
      "Opel Astra K 2016–2021 рр.",
      "Opel Astra L 2022– рр.",
      "Opel Combo 2002–2012 рр.",
      "Opel Combo 2012–2018 рр.",
      "Opel Combo 2019– рр.",
      "Opel Corsa B 1993–2004 рр.",
      "Opel Corsa C 2000–2006 рр.",
      "Opel Corsa D 2007–2014 рр.",
      "Opel Corsa E 2015–2019 рр.",
      "Opel Corsa F 2019– рр.",
      "Opel Crossland X 2017–2024 рр.",
      "Opel Frontera 1991–1998 рр.",
      "Opel Frontera 1998–2003 рр.",
      "Opel Frontera 2024– рр.",
      "Opel Grandland X 2017– рр.",
      "Opel Grandland 2024– рр.",
      "Opel Kadett 1984–1991 рр.",
      "Opel Insignia 2008–2017 рр.",
      "Opel Insignia 2017–2022 рр.",
      "Opel Meriva 2002–2010 рр.",
      "Opel Meriva 2010–2017 рр.",
      "Opel Mokka 2012–2021 рр.",
      "Opel Mokka 2021– рр.",
      "Opel Movano 2004–2010 рр.",
      "Opel Movano 2010–2021 рр.",
      "Opel Movano 2021– рр.",
      "Opel Omega A 1986–1993 рр.",
      "Opel Omega B 1994–2003 рр.",
      "Opel Signum 2003–2008 рр.",
      "Opel Tigra 1994–2001 рр.",
      "Opel Tigra 2001–2009 рр.",
      "Opel Vectra A 1987–1995 рр.",
      "Opel Vectra B 1995–2002 рр.",
      "Opel Vectra C 2002–2008 рр.",
      "Opel Vivaro 2001–2015 рр.",
      "Opel Vivaro 2015–2019 рр.",
      "Opel Vivaro 2019– рр.",
      "Opel Zafira A 1998–2005 рр.",
      "Opel Zafira B 2005–2011 рр.",
      "Opel Zafira C Tourer 2011–2019 рр.",
      "Opel Zafira Life 2019– рр.",
    ],
    Peugeot: [
      "Peugeot 106 1991–2003 рр.",
      "Peugeot 107 2005–2014 рр.",
      "Peugeot 1007 2005–2009 рр.",
      "Peugeot 108 2014–2021 рр.",
      "Peugeot 205 1983–1998 рр.",
      "Peugeot 206 1998–2024 рр.",
      "Peugeot 207 2006–2014 рр.",
      "Peugeot 208 2012–2019 рр.",
      "Peugeot 208 2019– рр.",
      "Peugeot 2008 2013–2019 рр.",
      "Peugeot 2008 2019– рр.",
      "Peugeot 306 1993–2001 рр.",
      "Peugeot 307 2001–2008 рр.",
      "Peugeot 308 2007–2013 рр.",
      "Peugeot 308 2014–2021 рр.",
      "Peugeot 308 2021– рр.",
      "Peugeot 3008 2008–2016 рр.",
      "Peugeot 3008 2016–2023 рр.",
      "Peugeot 3008 2024– рр.",
      "Peugeot 301 2012– рр.",
      "Peugeot 405 1987–1997 рр.",
      "Peugeot 406 1995–2004 рр.",
      "Peugeot 407 2004–2011 рр.",
      "Peugeot 408 2010–2018 рр.",
      "Peugeot 408 2022– рр.",
      "Peugeot 408 crossover (X) 2022– рр.",
      "Peugeot 4007 2007–2013 рр.",
      "Peugeot 4008 2012–2017 рр.",
      "Peugeot 5008 2009–2016 рр.",
      "Peugeot 5008 2016–2023 рр.",
      "Peugeot 5008 2024– рр.",
      "Peugeot 508 2010–2018 рр.",
      "Peugeot 508 2018– рр.",
      "Peugeot 605 1989–1999 рр.",
      "Peugeot 607 1999–2010 рр.",
      "Peugeot 806 1994–2002 рр.",
      "Peugeot 807 2002–2014 рр.",
      "Peugeot Bipper 2008–2017 рр.",
      "Peugeot Boxer 1994–2006 рр.",
      "Peugeot Boxer 2006–2025 рр.",
      "Peugeot Expert 1995–2007 рр.",
      "Peugeot Expert 2007–2016 рр.",
      "Peugeot Expert 2017– рр.",
      "Peugeot iOn 2010–2020 рр.",
      "Peugeot Landtrek 2020– рр.",
      "Peugeot Partner 1996–2008 рр.",
      "Peugeot Partner Tepee 2008–2018 рр.",
      "Peugeot Partner/Rifter 2019– рр.",
      "Peugeot RCZ 2010–2015 рр.",
      "Peugeot Traveller 2017– рр.",
    ],
    Polestar: [],
    Porsche: [],
    RAVON: [],
    Renault: [
      "Renault 19 1992–1998 рр.",
      "Renault Arkana 2019– рр.",
      "Renault Boreal 2026– рр.",
      "Renault Austral 2022– рр.",
      "Renault Captur 2013–2019 рр.",
      "Renault Captur 2019– рр.",
      "Renault Clio II 1998–2005 рр.",
      "Renault Clio III 2005–2012 рр.",
      "Renault Clio IV 2012–2019 рр.",
      "Renault Clio V 2019– рр.",
      "Renault Dokker 2013–2022 рр.",
      "Renault Duster 2008–2017 рр.",
      "Renault Duster 2018–2024 рр.",
      "Renault Duster 2024– рр.",
      "Renault Fluence 2009–2016 рр.",
      "Renault Espace 2002–2014 рр.",
      "Renault Espace 2014– рр.",
      "Renault Kadjar 2015–2022 рр.",
      "Renault Koleos 2008–2016 рр.",
      "Renault Koleos 2016–2024 рр.",
      "Renault Kangoo 1998–2008 рр.",
      "Renault Kangoo 2008–2020 рр.",
      "Renault Kangoo/Express 2021– рр.",
      "Renault Kardian 2023– рр.",
      "Renault City K-ZE 2021– рр.",
      "Renault Laguna 1994–2001 рр.",
      "Renault Laguna 2001–2007 рр.",
      "Renault Laguna 2007–2015 рр.",
      "Renault Latitude 2010–2015 рр.",
      "Renault Lodgy 2013–2022 рр.",
      "Renault Logan I 2005–2008 рр.",
      "Renault Logan I 2008–2013 рр.",
      "Renault Logan II 2013–2022 рр.",
      "Renault Logan MCV 2005–2013 рр.",
      "Renault Logan MCV 2013–2022 рр.",
      "Renault Magnum 2001–2013 рр.",
      "Renault Master 1998–2010 рр.",
      "Renault Master 2011–2023 рр.",
      "Renault Master 2024– рр.",
      "Renault Megane I 1996–2004 рр.",
      "Renault Megane II 2004–2009 рр.",
      "Renault Megane III 2009–2016 рр.",
      "Renault Megane IV 2016–2025 рр.",
      "Renault Megane E-Tech 2022– рр.",
      "Renault Modus 2005–2012 рр.",
      "Renault Premium 2006–2013 рр.",
      "Renault Rafale 2024– рр.",
      "Renault Sandero 2007–2013 рр.",
      "Renault Sandero 2013–2022 рр.",
      "Renault Scenic 1998–2003 рр.",
      "Renault Scenic/Grand 2003–2009 рр.",
      "Renault Scenic/Grand 2009–2016 рр.",
      "Renault Scenic/Grand 2016–2025 рр.",
      "Renault Symbioz 2026– рр.",
      "Renault Symbol 1999–2008 рр.",
      "Renault Symbol 2008–2013 рр.",
      "Renault Taliant 2021– рр.",
      "Renault Talisman 2015–2022 рр.",
      "Renault Trafic 2001–2015 рр.",
      "Renault Trafic 2015– рр.",
      "Renault Twingo 1992–2007 рр.",
      "Renault Twingo 2007–2014 рр.",
      "Renault Velsatis 2001–2009 рр.",
      "Renault Zoe 2012–2019 рр.",
      "Renault Zoe 2019– рр.",
    ],
    Rivian: [],
    "Rolls-Royce": [],
    Saab: [],
    Scania: [],
    Seat: [
      "Seat Alhambra 1996–2010 рр.",
      "Seat Alhambra 2010– рр.",
      "Seat Altea 2004–2015 рр.",
      "Seat Arosa 1997–2005 рр.",
      "Seat Arona 2017– рр.",
      "Seat Ateca 2016– рр.",
      "Seat Cordoba 1993–2002 рр.",
      "Seat Cordoba 2000–2009 рр.",
      "Seat Exeo 2008–2013 рр.",
      "Seat Ibiza 1993–2002 рр.",
      "Seat Ibiza 2002–2009 рр.",
      "Seat Ibiza 2010–2017 рр.",
      "Seat Ibiza 2017– рр.",
      "Seat Inca 1995–2003 рр.",
      "Seat Leon 1999–2005 рр.",
      "Seat Leon 2005–2012 рр.",
      "Seat Leon 2013–2020 рр.",
      "Seat Leon 2020– рр.",
      "Seat MII 2011–2019 рр.",
      "Seat Tarraco 2018– рр.",
      "Seat Toledo 1991–2000 рр.",
      "Seat Toledo 2000–2005 рр.",
      "Seat Toledo 2005–2012 рр.",
      "Seat Toledo 2012–2019 рр.",
    ],
    Seres: [],
    Sinotruk: [],
    Skoda: [
      "Skoda Citigo 2011–2020 рр.",
      "Skoda Elroq 2025– рр.",
      "Skoda Enyaq 2020– рр.",
      "Skoda Fabia 2000–2007 рр.",
      "Skoda Fabia 2007–2014 рр.",
      "Skoda Fabia 2014–2021 рр.",
      "Skoda Fabia 2021– рр.",
      "Skoda Kamiq 2019– рр.",
      "Skoda Karoq 2018– рр.",
      "Skoda Kodiaq 2016–2023 рр.",
      "Skoda Kodiaq 2023– рр.",
      "Skoda Octavia I Tour A4 1996–2010 рр.",
      "Skoda Octavia II A5 2006–2010 рр.",
      "Skoda Octavia II A5 2010–2013 рр.",
      "Skoda Octavia III A7 2013–2019 рр.",
      "Skoda Octavia IV A8 2020– рр.",
      "Skoda Rapid 2012–2019 рр.",
      "Skoda Roomster 2006–2015 рр.",
      "Skoda Scala 2018– рр.",
      "Skoda Superb 2001–2009 рр.",
      "Skoda Superb 2009–2015 рр.",
      "Skoda Superb 2015–2024 рр.",
      "Skoda Superb 2024– рр.",
      "Skoda Yeti 2009–2017 рр.",
    ],
    Smart: [],
    SsangYong: [],
    StreetScooter: [],
    Subaru: [
      "Subaru Ascent 2018– рр.",
      "Subaru BRZ 2012–2021 рр.",
      "Subaru BRZ 2021– рр.",
      "Subaru Crosstrek 2011–2017 рр.",
      "Subaru Crosstrek 2017–2023 рр.",
      "Subaru Crosstrek 2023– рр.",
      "Subaru Forester 1997–2002 рр.",
      "Subaru Forester 2002–2008 рр.",
      "Subaru Forester 2008–2013 рр.",
      "Subaru Forester 2013–2018 рр.",
      "Subaru Forester 2018–2024 рр.",
      "Subaru Forester 2024– рр.",
      "Subaru Justy 2007–2011 рр.",
      "Subaru Impreza 2000–2007 рр.",
      "Subaru Impreza 2007–2011 рр.",
      "Subaru Impreza 2011–2016 рр.",
      "Subaru Impreza 2016–2023 рр.",
      "Subaru Impreza 2023– рр.",
      "Subaru Legacy 2003–2009 рр.",
      "Subaru Legacy 2009–2014 рр.",
      "Subaru Uncharted 2025– рр.",
      "Subaru Legacy 2014–2019 рр.",
      "Subaru Outback 2000–2005 рр.",
      "Subaru Outback 2005–2009 рр.",
      "Subaru Outback 2009–2014 рр.",
      "Subaru Outback 2014–2019 рр.",
      "Subaru Outback 2019– рр.",
      "Subaru Outback 2025– рр.",
      "Subaru Solterra 2022– рр.",
      "Subaru Tribeca 2005–2014 рр.",
      "Subaru XV 2011–2017 рр.",
      "Subaru XV 2017–2023 рр.",
      "Subaru WRX 2014– рр.",
    ],
    Suzuki: [
      "Suzuki Alto 2009–2014 рр.",
      "Suzuki Equator 2009– рр.",
      "Suzuki Ignis 2016– рр.",
      "Suzuki Jimny 1998–2018 рр.",
      "Suzuki Jimny 2018– рр.",
      "Suzuki Liana 2001–2007 рр.",
      "Suzuki Kizashi 2009–2016 рр.",
      "Suzuki Vitara 1998–2006 рр.",
      "Suzuki Grand Vitara 2005–2017 рр.",
      "Suzuki Grand Vitara 2022– рр.",
      "Suzuki Vitara 2015– рр.",
      "Suzuki Splash 2007–2015 рр.",
      "Suzuki SX4 2006–2013 рр.",
      "Suzuki SX4 S-Cross 2013–2016 рр.",
      "Suzuki SX4 2016–2021 рр.",
      "Suzuki SX4 S-Cross 2021– рр.",
      "Suzuki Swift 2005–2010 рр.",
      "Suzuki Swift 2010–2017 рр.",
      "Suzuki Swift 2017–2024 рр.",
      "Suzuki Swift 2024– рр.",
      "Suzuki XL7 1998–2006 рр.",
    ],
    Tatra: [],
    Tesla: [],
    Toyota: [
      "Toyota 4Runner 1989–1995 рр.",
      "Toyota 4Runner 2009–2024 рр.",
      "Toyota Alphard 2023– рр.",
      "Toyota Avensis 1998–2003 рр.",
      "Toyota Avensis 2003–2009 рр.",
      "Toyota Avensis 2009–2018 рр.",
      "Toyota Auris 2007–2012 рр.",
      "Toyota Auris 2012–2018 рр.",
      "Toyota Avalon 2012–2018 рр.",
      "Toyota Avalon 2006–2012 рр.",
      "Toyota Avalon 2018– рр.",
      "Toyota Aygo 2007–2014 рр.",
      "Toyota Aygo 2014–2021 рр.",
      "Toyota bZ4X 2022– рр.",
      "Toyota bZ3 2023– рр.",
      "Toyota bZ3X 2025– рр.",
      "Toyota C-HR 2016–2023 рр.",
      "Toyota C-HR 2023– рр.",
      "Toyota C-HR+ 2025– рр.",
      "Toyota Carina E 1992–1997 рр.",
      "Toyota Camry 1991–1996 рр.",
      "Toyota Camry 1997–2002 рр.",
      "Toyota Camry 2001–2006 рр.",
      "Toyota Camry 2006–2011 рр.",
      "Toyota Camry 2011–2017 рр.",
      "Toyota Camry 2017–2023 рр.",
      "Toyota Camry 2024– рр.",
      "Toyota Corolla 1993–1998 рр.",
      "Toyota Corolla 1998–2002 рр.",
      "Toyota Corolla 2002–2007 рр.",
      "Toyota Corolla Verso 2004–2009 рр.",
      "Toyota Corolla 2007–2013 рр.",
      "Toyota Corolla 2013–2019 рр.",
      "Toyota Corolla 2019– рр.",
      "Toyota Corolla Cross 2020– рр.",
      "Toyota Corona 1996–2001 рр.",
      "Toyota Fortuner 2006–2015 рр.",
      "Toyota Fortuner 2015– рр.",
      "Toyota FJ Cruiser 2006–2022 рр.",
      "Toyota GR86 2021– рр.",
      "Toyota GT86 2011– рр.",
      "Toyota HiAce",
      "Toyota Hilux 1997–2005 рр.",
      "Toyota Hilux 2006–2015 рр.",
      "Toyota Hilux 2015– рр.",
      "Toyota Hilux 2025– рр.",
      "Toyota Highlander 2000–2008 рр.",
      "Toyota Highlander 2008–2013 рр.",
      "Toyota Highlander 2013–2019 рр.",
      "Toyota Highlander 2019– рр.",
      "Toyota Innova 2004–2015 рр.",
      "Toyota Innova 2015– рр.",
      "Toyota Innova 2022– рр.",
      "Toyota IQ 2008–2015 рр.",
      "Toyota Land Cruiser 70 1984– рр.",
      "Toyota Land Cruiser 80 1990–1997 рр.",
      "Toyota Land Cruiser 90 Prado 1996–2002 рр.",
      "Toyota Land Cruiser 100 1998–2007 рр.",
      "Toyota Land Cruiser Prado 120 2002–2009 рр.",
      "Toyota Land Cruiser Prado 150 2009–2023 рр.",
      "Toyota Land Cruiser Prado 250 2023– рр.",
      "Toyota Land Cruiser 200 2007–2021 рр.",
      "Toyota Land Cruiser 300 2021– рр.",
      "Toyota Mark X 2009– рр.",
      "Toyota MR2",
      "Toyota Previa 1990–2000 рр.",
      "Toyota Previa 2000–2006 рр.",
      "Toyota Previa 2006–2019 рр.",
      "Toyota Prius 2003–2009 рр.",
      "Toyota Prius 2009–2015 рр.",
      "Toyota Prius 2015–2022 рр.",
      "Toyota Prius 2023– рр.",
      "Toyota Prius C 2012–2019 рр.",
      "Toyota Prius Plus",
      "Toyota Proace 2016– рр.",
      "Toyota Proace City 2016– рр.",
      "Toyota RAV4 1996–2001 рр.",
      "Toyota RAV4 2001–2005 рр.",
      "Toyota RAV4 2006–2013 рр.",
      "Toyota RAV4 2013–2018 рр.",
      "Toyota RAV4 2019–2025 рр.",
      "Toyota RAV4 2025– рр.",
      "Toyota Raize 2019– рр.",
      "Toyota Supra 2019– рр.",
      "Toyota Sequoia 2007–2022 рр.",
      "Toyota Sequoia 2023– рр.",
      "Toyota Sienna 2003–2009 рр.",
      "Toyota Sienna 2010–2020 рр.",
      "Toyota Sienna 2020– рр.",
      "Toyota Tacoma 2004–2015 рр.",
      "Toyota Tacoma 2015–2023 рр.",
      "Toyota Tacoma 2023– рр.",
      "Toyota Tundra 2000–2006 рр.",
      "Toyota Tundra 2007–2021 рр.",
      "Toyota Tundra 2021– рр.",
      "Toyota Urban Cruiser 2009–2014 рр.",
      "Toyota Venza 2008–2017 рр.",
      "Toyota Venza 2020– рр.",
      "Toyota Verso 2009–2018 рр.",
      "Toyota Yaris Verso 2000–2004 рр.",
      "Toyota Yaris 1999–2006 рр.",
      "Toyota Yaris 2006–2011 рр.",
      "Toyota Yaris 2010–2020 рр.",
      "Toyota Yaris/Yaris Cross (XP210) 2020– рр.",
      "Toyota Yaris Cross (AC200) 2023– рр.",
    ],
    Volga: [],
    Volkswagen: [
      "Volkswagen LT 1995–2006 рр.",
      "Volkswagen Crafter 2006–2016 рр.",
      "Volkswagen Crafter 2016– рр.",
      "Volkswagen Caddy 1996–2003 рр.",
      "Volkswagen Caddy 2004–2010 рр.",
      "Volkswagen Caddy 2010–2015 рр.",
      "Volkswagen Caddy 2015–2020 рр.",
      "Volkswagen Caddy 2020– рр.",
      "Volkswagen T4 Transporter 1990–2003 рр.",
      "Volkswagen T4 Caravelle/Multivan 1990–2003 рр.",
      "Volkswagen T5 Transporter 2003–2010 рр.",
      "Volkswagen T5 Multivan 2003–2010 рр.",
      "Volkswagen T5 Caravelle 2004–2010 рр.",
      "Volkswagen T5 2010–2015 рр.",
      "Volkswagen T6 2015–2024 рр.",
      "Volkswagen T7 2021– рр.",
      "Volkswagen Arteon 2017–2025 рр.",
      "Volkswagen Amarok 2010–2022 рр.",
      "Volkswagen Amarok 2022– рр.",
      "Volkswagen Atlas (Terramont) 2016– рр.",
      "Volkswagen Beetle 1998–2005 рр.",
      "Volkswagen Beetle 2005–2011 рр.",
      "Volkswagen Beetle 2011–2015 рр.",
      "Volkswagen Bora 1998–2004 рр.",
      "Volkswagen E-Bora 2019– рр.",
      "Volkswagen E-Tharu 2020– рр.",
      "Volkswagen EOS 2006–2011 рр.",
      "Volkswagen EOS 2011–2016 рр.",
      "Volkswagen Fox 2003–2021 рр.",
      "Volkswagen Golf 1 1974–1983 рр.",
      "Volkswagen Golf 2 1983–1992 рр.",
      "Volkswagen Golf 3 1991–2001 рр.",
      "Volkswagen Golf 4 1997–2006 рр.",
      "Volkswagen Golf 5 2003–2009 рр.",
      "Volkswagen Golf Plus 2004–2014 рр.",
      "Volkswagen Golf 6 2008–2014 рр.",
      "Volkswagen Golf 7/E-Golf 2012–2020 рр.",
      "Volkswagen Golf 8 2019– рр.",
      "Volkswagen Golf Sportsvan 2014–2020 рр.",
      "Volkswagen Jetta 1998–2005 рр.",
      "Volkswagen Jetta 2006–2011 рр.",
      "Volkswagen Jetta 2011–2018 рр.",
      "Volkswagen Jetta 2018– рр.",
      "Volkswagen ID.3 2019– рр.",
      "Volkswagen ID.4 2020– рр.",
      "Volkswagen ID.5 2022– рр.",
      "Volkswagen ID.6 2021– рр.",
      "Volkswagen ID.7 2023– рр.",
      "Volkswagen ID BUZZ 2022– рр.",
      "Volkswagen ID. UNYX 2024– рр.",
      "Volkswagen Lavida/e-Lavida 2019– рр.",
      "Volkswagen Lupo 1999–2005 рр.",
      "Volkswagen Lupo 2005–2011 рр.",
      "Volkswagen Passat B3 1988–1993 рр.",
      "Volkswagen Passat B4 1993–1996 рр.",
      "Volkswagen Passat B5 1997–2005 рр.",
      "Volkswagen Passat B6 2006–2012 рр.",
      "Volkswagen Passat B7 2010–2015 рр.",
      "Volkswagen Passat CC 2008–2018 рр.",
      "Volkswagen Passat B8 2015–2023 рр.",
      "Volkswagen Passat B9 2023– рр.",
      "Volkswagen Phaeton 2002–2016 рр.",
      "Volkswagen Polo 1981–1994 рр.",
      "Volkswagen Polo 1994–2001 рр.",
      "Volkswagen Polo 2001–2009 рр.",
      "Volkswagen Polo 2010–2017 рр.",
      "Volkswagen Polo 2017– рр.",
      "Volkswagen Scirocco 2008–2017 рр.",
      "Volkswagen Sharan 1995–2010 рр.",
      "Volkswagen Sharan 2010–2023 рр.",
      "Volkswagen T-Cross 2019– рр.",
      "Volkswagen T-Roc 2017–2025 рр.",
      "Volkswagen T-Roc 2025– рр.",
      "Volkswagen Taigo 2020– рр.",
      "Volkswagen Taos/Tharu 2018–2024 рр.",
      "Volkswagen Tayron 2024– рр.",
      "Volkswagen Tiguan 2007–2016 рр.",
      "Volkswagen Tiguan 2016–2023 рр.",
      "Volkswagen Tiguan 2023– рр.",
      "Volkswagen Touran 2003–2010 рр.",
      "Volkswagen Touran 2010–2015 рр.",
      "Volkswagen Touran 2015– рр.",
      "Volkswagen Touareg 2002–2010 рр.",
      "Volkswagen Touareg 2010–2018 рр.",
      "Volkswagen Touareg 2018– рр.",
      "Volkswagen Vento 1992–1998 рр.",
      "Volkswagen Viloran 2020– рр.",
      "Volkswagen UP 2011–2023 рр.",
    ],
    Volvo: [
      "Volvo 440/460 1988–1996 рр.",
      "Volvo 700 серія 1982–1992 рр.",
      "Volvo 850 1991–1997 рр.",
      "Volvo 940/960 1990–1997 рр.",
      "Volvo ES90 2025– рр.",
      "Volvo EX30 2023– рр.",
      "Volvo EX90",
      "Volvo FH 1993–2012 рр.",
      "Volvo FH 2012– рр.",
      "Volvo FM 2012– рр.",
      "Volvo C30 2006–2012 рр.",
      "Volvo C70 2006–2010 рр.",
      "Volvo S40 1995–2004 рр.",
      "Volvo S40 2004–2012 рр.",
      "Volvo S60 2000–2009 рр.",
      "Volvo S60 2010–2018 рр.",
      "Volvo S60 2019– рр.",
      "Volvo S80 2006–2016 рр.",
      "Volvo S90 1997–1998 рр.",
      "Volvo S90/V90 2016– рр.",
      "Volvo V40 1995–2004 рр.",
      "Volvo V40 2012– рр.",
      "Volvo V50 2004–2012 рр.",
      "Volvo V60 2011–2018 рр.",
      "Volvo V60 2019– рр.",
      "Volvo V70 1997–2000 рр.",
      "Volvo V70 2000–2007 рр.",
      "Volvo V70 2007–2013 рр.",
      "Volvo V90 1997–1998 рр.",
      "Volvo XC40 2018– рр.",
      "Volvo XC60 2009–2017 рр.",
      "Volvo XC60 2017– рр.",
      "Volvo XC70 2000–2007 рр.",
      "Volvo XC70 2007–2013 рр.",
      "Volvo XC90 2002–2014 рр.",
      "Volvo XC90 2015– рр.",
    ],
    Wuling: [],
    Xiaomi: [],
    Xpeng: [],
    Zeekr: [],
    ГАЗ: [],
    УАЗ: [],
  };

  const CAR_SPECIFIC_CATEGORIES = {
    lighting: {
      label: "Оптика та світло під авто",
      subcategories: [
        "Фари та ліхтарі",
        "Міні-лінзи та бі-лінзи",
        "Денні ходові вогні (DRL)",
      ],
    },
    exterior: {
      label: "Зовнішній тюнінг (екстер'єр)",
      subcategories: [
        "Сплітери та дифузори",
        "Решітки радіатора",
        "Накладки на бампер та пороги",
      ],
    },
    exhaust: {
      label: "Вихлопні системи",
      subcategories: ["Кетбек та даунпайп системи", "Насадки на вихлоп"],
    },
  };

  const UNIVERSAL_CATEGORIES = {
    led_lamps: {
      label: "Універсальні LED-лампи",
      subcategories: [
        "Цоколь H7",
        "Цоколь H4",
        "Цоколь H11 / H8 / H9",
        "Цоколь HB3 / HB4",
      ],
    },
    interior: {
      label: "Салон та аксесуари",
      subcategories: [
        "Накладки на педалі",
        "Підсвітка салону",
        "Аксесуари та догляд",
      ],
    },
  };

  const ALL_CATEGORIES = {
    ...CAR_SPECIFIC_CATEGORIES,
    ...UNIVERSAL_CATEGORIES,
  };

  const PRODUCTS = [
    {
      id: "k12-h7",
      title: "LED лампи серії K12 75W (H7)",
      category: "led_lamps",
      subcategory: "Цоколь H7",
      brand: "K12",
      universal: true,
      cars: [],
      sku: "6123",
      price: 2800,
      oldPrice: 3100,
      badge: "Хіт",
      image: "images/products/k12-h7.jpg",
      description:
        "6400LM, 6000K, 12V, CAN BUS (<90%), гарантія 24 міс. Ціна за комплект.",
    },
    {
      id: "k12-h4",
      title: "LED лампи серії K12 75W (H4)",
      category: "led_lamps",
      subcategory: "Цоколь H4",
      brand: "K12",
      universal: true,
      cars: [],
      sku: "6116",
      price: 2990,
      oldPrice: null,
      badge: "Топ",
      image: "images/products/k12-h4.jpg",
      description:
        "6400LM, 6000K, 12V, CAN BUS (<90%), гарантія 24 міс. Ціна за комплект.",
    },
    {
      id: "m65-pro-h7",
      title: "LED лампи серії M65 PRO 65W (H7)",
      category: "led_lamps",
      subcategory: "Цоколь H7",
      brand: "M65 PRO",
      universal: true,
      cars: [],
      sku: "6260",
      price: 2300,
      oldPrice: 2550,
      badge: "EMC фільтр",
      image: "images/products/m65-pro-h7.jpg",
      description:
        "5500LM, 6000K, 12-30V, CAN BUS та EMC фільтр, гарантія 24 міс.",
    },
    {
      id: "ml45-h4",
      title: "LED Міні-лінзи ML45 45W (H4)",
      category: "lighting",
      subcategory: "Міні-лінзи та бі-лінзи",
      brand: "ML45",
      universal: false,
      cars: ["Audi A4 B9 (2015-2024 рр.)", "Audi A6 C7 (2011-2018 рр.)"],
      sku: "6918",
      price: 2200,
      oldPrice: null,
      badge: "СТГ",
      image: "images/products/ml45-h4.jpg",
      description:
        "3500LM, 6000K, чітка світлотіньова межа у рефлекторній фарі, 12 міс.",
    },
    {
      id: "exhaust-catback",
      title: "Спортивний вихлопний комплект",
      category: "exhaust",
      subcategory: "Кетбек та даунпайп системи",
      brand: "Tuning Plus Pro",
      universal: false,
      cars: ["Audi A4 B9 (2015-2024 рр.)", "Audi A5 (2016-2025 рр.)"],
      sku: "EX-104",
      price: 12500,
      oldPrice: 13800,
      badge: "-9%",
      image: "images/products/exhaust.jpg",
      description:
        "Нержавіюча сталь, глибокий спортивний звук, комплект кріплень.",
    },
    {
      id: "front-splitter",
      title: "Сплітер переднього бампера",
      category: "exterior",
      subcategory: "Сплітери та дифузори",
      brand: "CarbonLab",
      universal: false,
      cars: ["Audi A4 B8 (2007-2015 рр.)", "Audi A6 C8 (2018-2025 рр.)"],
      sku: "EXT-208",
      price: 3600,
      oldPrice: null,
      badge: "Новинка",
      image: "images/products/splitter.jpg",
      description:
        "Глянцевий чорний ABS-пластик, стійкий до подряпин та вологи.",
    },
    {
      id: "pedals-set",
      title: "Накладки на педалі (комплект)",
      category: "interior",
      subcategory: "Накладки на педалі",
      brand: "Tuning Plus Pro",
      universal: true,
      cars: [],
      sku: "INT-302",
      price: 1150,
      oldPrice: null,
      badge: null,
      image: "images/products/pedals.jpg",
      description:
        "Алюміній із гумовими вставками проти ковзання для МКПП / АКПП.",
    },
  ];

  const FALLBACK_IMAGE = "images/placeholder.jpg";
  const CART_STORAGE_KEY = "tuning_plus_cart_v1";

  const TELEGRAM_BOT_TOKEN = "9021193429:AAGq6DdT-wIeGRvMKRxzC8FcaxE704QXW70";
  [cite6];
  const TELEGRAM_CHAT_ID = "6551268752";
  [cite5];

  const guidedForm = document.getElementById("guidedSearchForm");
  const carTrigger = document.getElementById("carPickerTrigger");
  const carLabel = document.getElementById("carPickerLabel");
  const carClearBtn = document.getElementById("clearCarBtn");
  const carDropdown = document.getElementById("carPickerDropdown");

  const catTrigger = document.getElementById("catPickerTrigger");
  const catLabel = document.getElementById("catPickerLabel");
  const catDropdown = document.getElementById("catPickerDropdown");
  const catFilterInput = document.getElementById("catFilterInput");
  const pickAllCatsBtn = document.getElementById("pickAllCategoriesBtn");
  const resetAllBtn = document.getElementById("resetAllSearchBtn");
  const draftSummaryText = document.getElementById("draftSummaryText");

  const productsContainer = document.getElementById("productGrid");
  const topProductsGrid = document.getElementById("topProductsGrid");
  const newProductsGrid = document.getElementById("newProductsGrid");
  const productsHeading = document.getElementById("productsHeading");
  const resultInfo = document.getElementById("resultInfo");
  const emptyState = document.getElementById("emptyState");

  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");

  const cartItemsEl = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");
  const cartCountEl = document.getElementById("cartCount");
  const cartBubbleEl = document.getElementById("cartBubble");
  const cartPanelEl = document.getElementById("cartPanel");
  const backdropEl = document.getElementById("backdrop");
  const openCartBtns = [
    document.getElementById("openCart"),
    document.getElementById("headerCart"),
  ].filter(Boolean);
  const checkoutBtnEl = document.getElementById("checkoutBtn");
  const checkoutModalEl = document.getElementById("checkoutModal");
  const checkoutFormEl = document.getElementById("checkoutForm");
  const formMessageEl = document.getElementById("formMessage");

  const state = {
    selectedMake: "",
    selectedModel: "",
    carSearch: "",
    category: "all",
    subcategory: "",
    catSearch: "",
    search: "",
    sort: "default",
  };

  let cart = [];

  function normalizeDash(str) {
    return String(str || "")
      .replace(/[\u2013\u2014\u2212-]/g, "-")
      .toLowerCase()
      .trim();
  }

  function formatPrice(value) {
    const num = Number(value);
    return Number.isFinite(num)
      ? num.toLocaleString("uk-UA") + " грн"
      : "Ціну уточнюйте";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function updateSummaryText() {
    if (!draftSummaryText) return;
    const parts = [];
    if (state.selectedModel) {
      parts.push("Авто: " + state.selectedModel);
    } else if (state.selectedMake) {
      parts.push("Марка: " + state.selectedMake);
    }
    if (state.subcategory) {
      parts.push("Підкатегорія: " + state.subcategory);
    } else if (state.category !== "all" && ALL_CATEGORIES[state.category]) {
      parts.push("Категорія: " + ALL_CATEGORIES[state.category].label);
    }
    if (state.search.trim()) {
      parts.push("Пошук: «" + state.search.trim() + "»");
    }

    draftSummaryText.textContent = parts.length
      ? parts.join(" • ")
      : "Оберіть марку та модель або натисніть «Показати товари».";
  }

  function setDropdownOpen(trigger, dropdown, isOpen) {
    if (!dropdown) return;
    dropdown.style.display = isOpen ? "block" : "none";
    dropdown.classList.toggle("open", isOpen);
    if (trigger) {
      trigger.setAttribute("aria-expanded", String(isOpen));
    }
  }

  function closeAllDropdowns() {
    setDropdownOpen(carTrigger, carDropdown, false);
    setDropdownOpen(catTrigger, catDropdown, false);
  }

  function applyCategorySelection(catKey, subcat, labelText) {
    state.category = catKey || "all";
    state.subcategory = subcat || "";
    if (catLabel) {
      catLabel.textContent = labelText || "Категорія та підкатегорія";
    }
    closeAllDropdowns();
    renderCatalog();
  }

  function renderCarDropdown() {
    if (!carDropdown) return;
    carDropdown.replaceChildren();

    const searchWrap = document.createElement("div");
    searchWrap.className = "picker-search-box";

    const input = document.createElement("input");
    input.type = "search";
    input.className = "picker-search-input";
    input.value = state.carSearch;
    input.placeholder = state.selectedMake
      ? "Пошук моделі " + state.selectedMake + "..."
      : "Пошук марки або моделі...";
    input.addEventListener("click", (e) => e.stopPropagation());
    input.addEventListener("input", (e) => {
      state.carSearch = e.target.value || "";
      renderCarDropdown();
    });
    searchWrap.appendChild(input);
    carDropdown.appendChild(searchWrap);

    const listBox = document.createElement("div");
    listBox.style.cssText =
      "max-height:240px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;";

    const query = state.carSearch.trim().toLowerCase();

    if (state.selectedMake && !query) {
      const backBtn = document.createElement("button");
      backBtn.type = "button";
      backBtn.textContent = "← Усі марки (" + state.selectedMake + ")";
      backBtn.style.cssText =
        "text-align:left;padding:8px 10px;border:none;border-radius:8px;background:#f4f4f5;color:#111827;font-weight:700;cursor:pointer;margin-bottom:4px;";
      backBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.selectedMake = "";
        renderCarDropdown();
      });
      listBox.appendChild(backBtn);

      const models = CAR_MODELS_BY_MAKE[state.selectedMake] || [];
      models.forEach((modelName) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = modelName;
        const isSelected = state.selectedModel === modelName;
        btn.style.cssText =
          "text-align:left;padding:8px 10px;border:none;border-radius:8px;background:" +
          (isSelected ? "#eef2ff" : "#ffffff") +
          ";color:#141414;font-size:14px;cursor:pointer;font-weight:" +
          (isSelected ? "600" : "400") +
          ";";
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          state.selectedModel = modelName;
          state.carSearch = "";
          if (carLabel) carLabel.textContent = modelName;
          closeAllDropdowns();
          renderCatalog();
        });
        listBox.appendChild(btn);
      });
    } else if (query) {
      const matches = [];
      Object.entries(CAR_MODELS_BY_MAKE).forEach(([make, models]) => {
        if (make.toLowerCase().includes(query)) {
          matches.push({ type: "make", make, label: make + " (усі моделі)" });
        }
        models.forEach((model) => {
          if (model.toLowerCase().includes(query)) {
            matches.push({ type: "model", make, model, label: model });
          }
        });
      });

      if (matches.length === 0) {
        const empty = document.createElement("div");
        empty.textContent = "Нічого не знайдено";
        empty.style.cssText = "padding:10px;color:#71717a;font-size:14px;";
        listBox.appendChild(empty);
      } else {
        matches.forEach((item) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.textContent = item.label;
          btn.style.cssText =
            "text-align:left;padding:8px 10px;border:none;border-radius:8px;background:#ffffff;color:#141414;font-size:14px;cursor:pointer;";
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            if (item.type === "make") {
              state.selectedMake = item.make;
              state.selectedModel = "";
              state.carSearch = "";
              if (carLabel) carLabel.textContent = item.make;
              renderCarDropdown();
              renderCatalog();
            } else {
              state.selectedMake = item.make;
              state.selectedModel = item.model;
              state.carSearch = "";
              if (carLabel) carLabel.textContent = item.model;
              closeAllDropdowns();
              renderCatalog();
            }
          });
          listBox.appendChild(btn);
        });
      }
    } else {
      Object.keys(CAR_MODELS_BY_MAKE).forEach((make) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = make + " (" + CAR_MODELS_BY_MAKE[make].length + ")";
        btn.style.cssText =
          "text-align:left;padding:9px 10px;border:none;border-radius:8px;background:#ffffff;color:#141414;font-size:14px;font-weight:600;cursor:pointer;";
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          state.selectedMake = make;
          state.selectedModel = "";
          if (carLabel) carLabel.textContent = make;
          renderCarDropdown();
          renderCatalog();
        });
        listBox.appendChild(btn);
      });
    }

    carDropdown.appendChild(listBox);

    requestAnimationFrame(() => {
      if (document.activeElement !== input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    });
  }

  function renderCatDropdown() {
    if (!catDropdown) return;

    let optionsBox = catDropdown.querySelector(".tp-cat-options");
    if (!optionsBox) {
      optionsBox = document.createElement("div");
      optionsBox.className = "tp-cat-options";
      optionsBox.style.cssText =
        "max-height:240px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;";
      catDropdown.appendChild(optionsBox);
    }

    const q = state.catSearch.trim().toLowerCase();
    optionsBox.replaceChildren();

    Object.entries(ALL_CATEGORIES).forEach(([catKey, catObj]) => {
      const subs = Array.isArray(catObj.subcategories)
        ? catObj.subcategories
        : [];
      const catMatches = catObj.label.toLowerCase().includes(q);
      const matchingSubs = q
        ? subs.filter((s) => s.toLowerCase().includes(q))
        : subs;

      if (!catMatches && matchingSubs.length === 0) return;

      const catBtn = document.createElement("button");
      catBtn.type = "button";
      catBtn.textContent = catObj.label;
      catBtn.style.cssText =
        "text-align:left;padding:8px 10px;border:none;border-radius:8px;background:" +
        (state.category === catKey && !state.subcategory
          ? "#eef2ff"
          : "#f8fafc") +
        ";color:#111827;font-size:14px;font-weight:700;cursor:pointer;";
      catBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        applyCategorySelection(catKey, "", catObj.label);
      });
      optionsBox.appendChild(catBtn);

      matchingSubs.forEach((subName) => {
        const subBtn = document.createElement("button");
        subBtn.type = "button";
        subBtn.textContent = "  • " + subName;
        const isSubSelected =
          state.category === catKey && state.subcategory === subName;
        subBtn.style.cssText =
          "text-align:left;padding:6px 10px 6px 18px;border:none;border-radius:8px;background:" +
          (isSubSelected ? "#e0e7ff" : "#ffffff") +
          ";color:#334155;font-size:13px;cursor:pointer;";
        subBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          applyCategorySelection(
            catKey,
            subName,
            catObj.label + " — " + subName,
          );
        });
        optionsBox.appendChild(subBtn);
      });
    });

    if (optionsBox.children.length === 0) {
      const empty = document.createElement("div");
      empty.textContent = "Категорій не знайдено";
      empty.style.cssText = "padding:10px;color:#71717a;font-size:14px;";
      optionsBox.appendChild(empty);
    }
  }

  function resetAllFilters() {
    state.selectedMake = "";
    state.selectedModel = "";
    state.carSearch = "";
    state.category = "all";
    state.subcategory = "";
    state.catSearch = "";
    state.search = "";
    state.sort = "default";
    if (carLabel) carLabel.textContent = "Оберіть марку або модель";
    if (catLabel) catLabel.textContent = "Категорія та підкатегорія";
    if (catFilterInput) catFilterInput.value = "";
    if (searchInput) searchInput.value = "";
    closeAllDropdowns();
    renderCatalog();
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      cart = Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      cart = [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (err) {
      // Ігноруємо помилки сховища
    }
  }

  function getCartCount() {
    return cart.reduce((sum, item) => sum + Number(item.qty || 1), 0);
  }

  function getCartTotal() {
    return cart.reduce(
      (sum, item) => sum + Number(item.price || 0) * Number(item.qty || 1),
      0,
    );
  }

  function openCartPanel() {
    if (!cartPanelEl) return;
    cartPanelEl.classList.add("open");
    if (backdropEl) backdropEl.classList.add("open");
  }

  function closeCartPanel() {
    if (!cartPanelEl) return;
    cartPanelEl.classList.remove("open");
    if (
      backdropEl &&
      (!checkoutModalEl || !checkoutModalEl.classList.contains("open"))
    ) {
      backdropEl.classList.remove("open");
    }
  }

  function openCheckoutModal() {
    if (!checkoutModalEl) return;
    closeCartPanel();
    checkoutModalEl.classList.add("open");
    checkoutModalEl.setAttribute("aria-hidden", "false");
    if (backdropEl) backdropEl.classList.add("open");
  }

  function closeCheckoutModal() {
    if (!checkoutModalEl) return;
    checkoutModalEl.classList.remove("open");
    checkoutModalEl.setAttribute("aria-hidden", "true");
    if (
      backdropEl &&
      (!cartPanelEl || !cartPanelEl.classList.contains("open"))
    ) {
      backdropEl.classList.remove("open");
    }
  }

  function addToCart(product, shouldOpenPanel = true) {
    if (!product) return;
    const itemId = String(product.id || product.sku || product.title);
    const existing = cart.find((entry) => String(entry.id) === itemId);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: itemId,
        title: product.title || "Товар",
        price: Number(product.price) || 0,
        image: product.image || FALLBACK_IMAGE,
        sku: product.sku || "",
        qty: 1,
      });
    }

    saveCart();
    updateCartUI();
    if (shouldOpenPanel) {
      openCartPanel();
    }
  }

  function changeCartQty(itemId, delta) {
    const idx = cart.findIndex((entry) => String(entry.id) === String(itemId));
    if (idx === -1) return;

    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }

    saveCart();
    updateCartUI();
  }

  function removeFromCart(itemId) {
    cart = cart.filter((entry) => String(entry.id) !== String(itemId));
    saveCart();
    updateCartUI();
  }

  function updateCartUI() {
    const totalCount = getCartCount();
    const totalPrice = getCartTotal();

    if (cartCountEl) cartCountEl.textContent = String(totalCount);
    if (cartBubbleEl) cartBubbleEl.textContent = String(totalCount);
    if (cartTotalEl) cartTotalEl.textContent = formatPrice(totalPrice);

    if (!cartItemsEl) return;
    cartItemsEl.replaceChildren();

    if (cart.length === 0) {
      const emptyMsg = document.createElement("p");
      emptyMsg.className = "result-info";
      emptyMsg.textContent = "Кошик порожній. Додайте товар із каталогу.";
      cartItemsEl.appendChild(emptyMsg);
      return;
    }

    const fragment = document.createDocumentFragment();

    cart.forEach((item) => {
      const row = document.createElement("div");
      row.className = "cart-row";

      const img = document.createElement("img");
      img.src = item.image || FALLBACK_IMAGE;
      img.alt = item.title;
      img.addEventListener("error", () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = "1";
        img.src = FALLBACK_IMAGE;
      });

      const info = document.createElement("div");
      info.className = "cart-row-info";

      const title = document.createElement("div");
      title.className = "cart-row-title";
      title.textContent = item.title;

      const price = document.createElement("div");
      price.className = "cart-row-price";
      price.textContent = formatPrice(
        Number(item.price) * Number(item.qty || 1),
      );

      const qtyControls = document.createElement("div");
      qtyControls.className = "qty-controls";

      const minusBtn = document.createElement("button");
      minusBtn.type = "button";
      minusBtn.className = "qty-btn";
      minusBtn.textContent = "−";
      minusBtn.setAttribute("aria-label", "Зменшити кількість");
      minusBtn.addEventListener("click", () => changeCartQty(item.id, -1));

      const qtyVal = document.createElement("span");
      qtyVal.textContent = String(item.qty);

      const plusBtn = document.createElement("button");
      plusBtn.type = "button";
      plusBtn.className = "qty-btn";
      plusBtn.textContent = "+";
      plusBtn.setAttribute("aria-label", "Збільшити кількість");
      plusBtn.addEventListener("click", () => changeCartQty(item.id, 1));

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "remove-btn";
      removeBtn.textContent = "Видалити";
      removeBtn.addEventListener("click", () => removeFromCart(item.id));

      qtyControls.append(minusBtn, qtyVal, plusBtn, removeBtn);
      info.append(title, price, qtyControls);
      row.append(img, info);
      fragment.appendChild(row);
    });

    cartItemsEl.appendChild(fragment);
  }

  async function sendOrderToTelegram({ name, phone, comment, items, total }) {
    const cleanToken = String(TELEGRAM_BOT_TOKEN || "").trim();
    const cleanChatId = String(TELEGRAM_CHAT_ID || "").trim();

    if (!cleanToken || !cleanChatId) {
      throw new Error("Не вказано TELEGRAM_BOT_TOKEN або TELEGRAM_CHAT_ID");
    }

    const lines = items.map(
      (item, i) =>
        `${i + 1}. ${escapeHtml(item.title)}${item.sku ? ` [${escapeHtml(item.sku)}]` : ""} — ${item.qty} шт. × ${formatPrice(item.price)}`,
    );

    const text = [
      "🛒 <b>Нове замовлення — Тюнінг Плюс</b>",
      `👤 <b>Ім'я:</b> ${escapeHtml(name)}`,
      `📞 <b>Телефон:</b> ${escapeHtml(phone)}`,
      comment ? `💬 <b>Коментар:</b> ${escapeHtml(comment)}` : "",
      "",
      "<b>Товари:</b>",
      ...lines,
      "",
      `💰 <b>Разом:</b> ${formatPrice(total)}`,
    ]
      .filter(Boolean)
      .join("\n");

    const response = await fetch(
      `https://api.telegram.org/bot${cleanToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: cleanChatId,
          text,
          parse_mode: "HTML",
        }),
      },
    );

    const data = await response.json().catch(() => null);
    if (!response.ok || !data || !data.ok) {
      const reason = data?.description || `HTTP ${response.status}`;
      console.error("Telegram API error:", data || response.status);
      throw new Error(reason);
    }

    return { ok: true };
  }

  let modalBackdrop = null;
  let modalTitleEl = null;
  let modalSkuEl = null;
  let modalPriceEl = null;
  let modalDescEl = null;
  let modalImgEl = null;
  let modalProductInput = null;
  let modalForm = null;
  let modalStatusEl = null;

  function ensureModal() {
    if (modalBackdrop) return;

    modalBackdrop = document.createElement("div");
    modalBackdrop.id = "product-modal";
    modalBackdrop.setAttribute("aria-hidden", "true");
    modalBackdrop.style.cssText =
      "display:none;position:fixed;inset:0;background:rgba(0,0,0,0.65);z-index:9999;align-items:center;justify-content:center;padding:16px;";

    const dialog = document.createElement("div");
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.style.cssText =
      "background:#ffffff;color:#111827;max-width:520px;width:100%;border-radius:12px;padding:20px;position:relative;box-shadow:0 12px 32px rgba(0,0,0,0.35);";

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Закрити вікно");
    closeBtn.textContent = "×";
    closeBtn.style.cssText =
      "position:absolute;top:12px;right:14px;width:32px;height:32px;border:none;background:#f1f5f9;color:#111827;border-radius:50%;font-size:20px;line-height:1;cursor:pointer;";

    modalImgEl = document.createElement("img");
    modalImgEl.alt = "";
    modalImgEl.style.cssText =
      "width:100%;max-height:220px;object-fit:cover;border-radius:8px;margin-bottom:12px;";
    modalImgEl.addEventListener("error", () => {
      if (modalImgEl.dataset.fallbackApplied) return;
      modalImgEl.dataset.fallbackApplied = "1";
      modalImgEl.src = FALLBACK_IMAGE;
    });

    modalTitleEl = document.createElement("h3");
    modalTitleEl.style.cssText = "margin:0 0 6px;font-size:20px;";

    modalSkuEl = document.createElement("div");
    modalSkuEl.style.cssText =
      "font-size:13px;color:#64748b;margin-bottom:8px;";

    modalPriceEl = document.createElement("div");
    modalPriceEl.style.cssText =
      "font-size:18px;font-weight:700;margin-bottom:10px;";

    modalDescEl = document.createElement("p");
    modalDescEl.style.cssText =
      "margin:0 0 16px;font-size:14px;line-height:1.45;color:#334155;";

    modalForm = document.createElement("form");
    modalForm.style.cssText = "display:flex;flex-direction:column;gap:10px;";

    modalProductInput = document.createElement("input");
    modalProductInput.type = "hidden";
    modalProductInput.name = "product";

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.name = "customer_name";
    nameInput.placeholder = "Ваше ім'я";
    nameInput.required = true;
    nameInput.style.cssText =
      "padding:10px;border:1px solid #cbd5e1;border-radius:8px;";

    const phoneInput = document.createElement("input");
    phoneInput.type = "tel";
    phoneInput.name = "customer_phone";
    phoneInput.placeholder = "Телефон (+380...)";
    phoneInput.required = true;
    phoneInput.style.cssText =
      "padding:10px;border:1px solid #cbd5e1;border-radius:8px;";

    const submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.textContent = "Замовити товар";
    submitBtn.style.cssText =
      "padding:11px 16px;border:none;border-radius:8px;background:#111827;color:#ffffff;font-weight:600;cursor:pointer;";

    modalStatusEl = document.createElement("div");
    modalStatusEl.style.cssText =
      "font-size:14px;margin-top:6px;min-height:20px;";

    modalForm.append(
      modalProductInput,
      nameInput,
      phoneInput,
      submitBtn,
      modalStatusEl,
    );
    dialog.append(
      closeBtn,
      modalImgEl,
      modalTitleEl,
      modalSkuEl,
      modalPriceEl,
      modalDescEl,
      modalForm,
    );
    modalBackdrop.appendChild(dialog);
    document.body.appendChild(modalBackdrop);

    function closeModal() {
      modalBackdrop.style.display = "none";
      modalBackdrop.setAttribute("aria-hidden", "true");
      if (modalStatusEl) modalStatusEl.textContent = "";
    }

    closeBtn.addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalBackdrop.style.display === "flex") {
        closeModal();
      }
    });

    modalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!nameInput.value.trim() || !phoneInput.value.trim()) {
        modalStatusEl.style.color = "#b91c1c";
        modalStatusEl.textContent = "Заповніть ім'я та номер телефону.";
        return;
      }
      modalStatusEl.style.color = "#15803d";
      modalStatusEl.textContent =
        'Заявку на "' + modalProductInput.value + '" сформовано.';
      modalForm.reset();
    });
  }

  function openProductModal(product) {
    ensureModal();
    delete modalImgEl.dataset.fallbackApplied;
    modalImgEl.src = product.image || FALLBACK_IMAGE;
    modalImgEl.alt = product.title || "Товар";
    modalTitleEl.textContent = product.title || "Без назви";
    modalSkuEl.textContent = product.sku
      ? "Артикул: " +
        product.sku +
        (product.brand ? " • Бренд: " + product.brand : "")
      : "";
    modalPriceEl.textContent = formatPrice(product.price);
    modalDescEl.textContent = product.description || "";
    modalProductInput.value =
      product.title + " (" + (product.sku || product.id) + ")";
    modalStatusEl.textContent = "";

    modalBackdrop.style.display = "flex";
    modalBackdrop.setAttribute("aria-hidden", "false");
  }

  function createProductCard(product) {
    const card = document.createElement("article");
    card.className = "product-card";

    if (product.badge) {
      const badge = document.createElement("span");
      badge.className = "product-card__badge";
      badge.textContent = product.badge;
      card.appendChild(badge);
    }

    const imgWrap = document.createElement("div");
    imgWrap.className = "product-card__img-wrap";

    const img = document.createElement("img");
    img.className = "product-card__image";
    img.src = product.image || FALLBACK_IMAGE;
    img.alt = product.title || "Товар";
    img.loading = "lazy";
    img.addEventListener("error", () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = "1";
      img.src = FALLBACK_IMAGE;
    });
    imgWrap.appendChild(img);

    const body = document.createElement("div");
    body.className = "product-card__body";

    const title = document.createElement("h3");
    title.className = "product-card__title";
    title.textContent = product.title;

    const desc = document.createElement("p");
    desc.className = "product-card__desc";
    desc.textContent = product.description || "";

    const footer = document.createElement("div");
    footer.className = "product-card__footer";
    footer.style.cssText =
      "display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;";

    const priceBox = document.createElement("div");
    priceBox.className = "product-card__price-box";

    const price = document.createElement("span");
    price.className = "product-card__price";
    price.textContent = formatPrice(product.price);
    priceBox.appendChild(price);

    if (product.oldPrice && Number(product.oldPrice) > Number(product.price)) {
      const oldPrice = document.createElement("span");
      oldPrice.className = "product-card__old-price";
      oldPrice.textContent = formatPrice(product.oldPrice);
      priceBox.appendChild(oldPrice);
    }

    const actions = document.createElement("div");
    actions.style.cssText = "display:flex;align-items:center;gap:6px;";

    const infoBtn = document.createElement("button");
    infoBtn.type = "button";
    infoBtn.className = "product-card__btn product-card__btn--sm";
    infoBtn.textContent = "Деталі";
    infoBtn.style.cssText =
      "padding:7px 10px;font-size:12px;line-height:1.2;border-radius:8px;background:#f4f4f5;color:#27272a;border:1px solid #e4e4e7;cursor:pointer;";
    infoBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openProductModal(product);
    });

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "add-cart";
    addBtn.textContent = "В кошик";
    addBtn.style.cssText =
      "padding:7px 12px;font-size:12px;line-height:1.2;border-radius:8px;cursor:pointer;";
    addBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(product, true);
    });

    actions.append(infoBtn, addBtn);
    footer.append(priceBox, actions);
    body.append(title, desc, footer);
    card.append(imgWrap, body);

    return card;
  }

  function matchesCarFilter(item) {
    if (!state.selectedModel && !state.selectedMake) return true;
    if (item.universal) return true;

    const cars = Array.isArray(item.cars) ? item.cars : [];
    if (state.selectedModel) {
      const targetModel = normalizeDash(state.selectedModel);
      return cars.some((c) => normalizeDash(c) === targetModel);
    }

    const targetMake = normalizeDash(state.selectedMake);
    return cars.some((c) => normalizeDash(c).startsWith(targetMake + " "));
  }

  function getFilteredProducts() {
    const query = state.search.trim().toLowerCase();

    const filtered = PRODUCTS.filter((item) => {
      if (state.category !== "all" && item.category !== state.category)
        return false;
      if (state.subcategory && item.subcategory !== state.subcategory)
        return false;
      if (!matchesCarFilter(item)) return false;

      if (!query) return true;
      const catLabel = ALL_CATEGORIES[item.category]?.label || "";
      const carsText = Array.isArray(item.cars) ? item.cars.join(" ") : "";
      const hay = (
        item.title +
        " " +
        item.sku +
        " " +
        (item.brand || "") +
        " " +
        catLabel +
        " " +
        (item.subcategory || "") +
        " " +
        carsText +
        " " +
        item.description
      ).toLowerCase();
      return hay.includes(query);
    });

    if (state.sort === "price-asc") {
      return [...filtered].sort((a, b) => Number(a.price) - Number(b.price));
    }
    if (state.sort === "price-desc") {
      return [...filtered].sort((a, b) => Number(b.price) - Number(a.price));
    }
    if (state.sort === "title-asc") {
      return [...filtered].sort((a, b) =>
        String(a.title).localeCompare(String(b.title), "uk"),
      );
    }

    return filtered;
  }

  function renderShowcases() {
    if (topProductsGrid) {
      topProductsGrid.replaceChildren();
      const topItems = PRODUCTS.filter((p) =>
        ["Хіт", "Топ", "-9%", "СТГ"].includes(p.badge),
      );
      const frag = document.createDocumentFragment();
      topItems.forEach((item) => frag.appendChild(createProductCard(item)));
      topProductsGrid.appendChild(frag);
    }

    if (newProductsGrid) {
      newProductsGrid.replaceChildren();
      const newItems = PRODUCTS.filter(
        (p) => p.badge === "Новинка" || p.badge === "EMC фільтр",
      );
      const frag = document.createDocumentFragment();
      newItems.forEach((item) => frag.appendChild(createProductCard(item)));
      newProductsGrid.appendChild(frag);
    }
  }

  function renderCatalog() {
    updateSummaryText();
    const items = getFilteredProducts();

    if (productsHeading) {
      if (state.selectedModel) {
        productsHeading.textContent = "Товари для " + state.selectedModel;
      } else if (state.selectedMake) {
        productsHeading.textContent = "Товари для марки " + state.selectedMake;
      } else if (state.subcategory) {
        productsHeading.textContent = state.subcategory;
      } else if (state.category !== "all" && ALL_CATEGORIES[state.category]) {
        productsHeading.textContent = ALL_CATEGORIES[state.category].label;
      } else if (state.search.trim()) {
        productsHeading.textContent = "Пошук: " + state.search.trim();
      } else {
        productsHeading.textContent = "Популярні товари";
      }
    }

    if (resultInfo) {
      resultInfo.textContent = "Знайдено товарів: " + items.length;
    }

    if (emptyState) {
      emptyState.hidden = items.length > 0;
    }

    if (!productsContainer) return;
    productsContainer.replaceChildren();
    const fragment = document.createDocumentFragment();
    items.forEach((product) => {
      fragment.appendChild(createProductCard(product));
    });
    productsContainer.appendChild(fragment);
  }

  if (carTrigger && carDropdown) {
    carTrigger.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = carDropdown.style.display !== "block";
      closeAllDropdowns();
      setDropdownOpen(carTrigger, carDropdown, willOpen);
      if (willOpen) renderCarDropdown();
    });
  }

  if (carClearBtn) {
    carClearBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      state.selectedMake = "";
      state.selectedModel = "";
      state.carSearch = "";
      if (carLabel) carLabel.textContent = "Оберіть марку або модель";
      closeAllDropdowns();
      renderCatalog();
    });
  }

  if (catTrigger && catDropdown) {
    catTrigger.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = catDropdown.style.display !== "block";
      closeAllDropdowns();
      setDropdownOpen(catTrigger, catDropdown, willOpen);
      if (willOpen) {
        renderCatDropdown();
        if (catFilterInput) catFilterInput.focus();
      }
    });
  }

  if (catFilterInput) {
    catFilterInput.addEventListener("click", (e) => e.stopPropagation());
    catFilterInput.addEventListener("input", (e) => {
      state.catSearch = e.target.value || "";
      renderCatDropdown();
    });
  }

  if (pickAllCatsBtn) {
    pickAllCatsBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      state.catSearch = "";
      if (catFilterInput) catFilterInput.value = "";
      applyCategorySelection("all", "", "Усі категорії");
    });
  }

  if (resetAllBtn) {
    resetAllBtn.addEventListener("click", resetAllFilters);
  }

  document.addEventListener("click", (e) => {
    const resetTrigger = e.target.closest("[data-reset-all]");
    if (resetTrigger) {
      e.preventDefault();
      resetAllFilters();
      return;
    }

    const quickTypeBtn = e.target.closest("[data-quick-type]");
    if (quickTypeBtn) {
      const quickType = quickTypeBtn.dataset.quickType || "";
      state.search = quickType;
      state.category = "all";
      state.subcategory = "";
      if (searchInput) searchInput.value = quickType;
      renderCatalog();
      document
        .getElementById("products")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const quickSubBtn = e.target.closest("[data-quick-sub]");
    if (quickSubBtn) {
      const quickSub = quickSubBtn.dataset.quickSub || "";
      state.search = quickSub;
      state.category = "all";
      state.subcategory = "";
      if (searchInput) searchInput.value = quickSub;
      renderCatalog();
      document
        .getElementById("products")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const quickQueryBtn = e.target.closest("[data-quick-query]");
    if (quickQueryBtn) {
      const q = quickQueryBtn.dataset.quickQuery || "";
      state.search = q;
      if (searchInput) searchInput.value = q;
      renderCatalog();
      document
        .getElementById("products")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const inCar =
      (carDropdown && carDropdown.contains(e.target)) ||
      (carTrigger && carTrigger.contains(e.target));
    const inCat =
      (catDropdown && catDropdown.contains(e.target)) ||
      (catTrigger && catTrigger.contains(e.target));
    if (!inCar && !inCat) {
      closeAllDropdowns();
    }
  });

  if (guidedForm) {
    guidedForm.addEventListener("submit", (e) => {
      e.preventDefault();
      closeAllDropdowns();
      renderCatalog();
      const targetSection =
        document.getElementById("products") ||
        document.getElementById("catalog");
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllDropdowns();
  });

  openCartBtns.forEach((btn) => {
    btn.addEventListener("click", openCartPanel);
  });

  if (cartPanelEl) {
    cartPanelEl.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", closeCartPanel);
    });
  }

  if (backdropEl) {
    backdropEl.addEventListener("click", () => {
      closeCartPanel();
      closeCheckoutModal();
    });
  }

  if (checkoutBtnEl) {
    checkoutBtnEl.addEventListener("click", () => {
      if (cart.length === 0) return;
      openCheckoutModal();
    });
  }

  if (checkoutModalEl) {
    checkoutModalEl.querySelectorAll("[data-modal-close]").forEach((btn) => {
      btn.addEventListener("click", closeCheckoutModal);
    });
    checkoutModalEl.addEventListener("click", (e) => {
      if (e.target === checkoutModalEl) closeCheckoutModal();
    });
  }

  if (checkoutFormEl) {
    checkoutFormEl.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (cart.length === 0) return;

      const formData = new FormData(checkoutFormEl);
      const name = String(formData.get("name") || "").trim();
      const phone = String(formData.get("phone") || "").trim();
      const comment = String(formData.get("comment") || "").trim();
      const itemsSnapshot = cart.map((item) => ({ ...item }));
      const totalSnapshot = getCartTotal();
      const summary = itemsSnapshot
        .map((item) => `${item.title} ×${item.qty}`)
        .join(", ");

      const submitBtn = checkoutFormEl.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      try {
        await sendOrderToTelegram({
          name,
          phone,
          comment,
          items: itemsSnapshot,
          total: totalSnapshot,
        });

        cart = [];
        saveCart();
        updateCartUI();
        checkoutFormEl.reset();

        if (formMessageEl) {
          formMessageEl.hidden = false;
          formMessageEl.textContent = `Заявку надіслано в Telegram (${summary}). Менеджер зв'яжеться з вами найближчим часом.`;
        }
      } catch (err) {
        if (formMessageEl) {
          formMessageEl.hidden = false;
          formMessageEl.textContent =
            "Не вдалося надіслати заявку в Telegram: " +
            (err?.message || "перевірте токен або з'єднання") +
            ".";
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      state.search = searchInput ? searchInput.value || "" : "";
      renderCatalog();
      document
        .getElementById("products")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.search = e.target.value || "";
      renderCatalog();
    });
  }

  loadCart();
  updateCartUI();
  renderShowcases();
  renderCatalog();
});
