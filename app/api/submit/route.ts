// app/api/track/submit/route.ts
//
// Registra el evento 'submit' del simulacro de phishing por token.
// NUNCA recibe ni procesa usuario/contraseña: la landing (app/l/[token])
// no envía esos campos, solo llama a esta ruta con el token en la URL.

import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('t');
  if (!token) return NextResponse.json({ ok: false }, { status: 400 });

  // Evita duplicar el evento si el funcionario envía el formulario más de una vez
  const { data: existente } = await supabase
    .from('eventos')
    .select('id')
    .eq('token', token)
    .eq('tipo', 'submit')
    .maybeSingle();

  if (!existente) {
    await supabase.from('eventos').insert({ token, tipo: 'submit' });
  }

  // 204: sin contenido — sendBeacon/fetch no-cors no leen el body igual
  return new NextResponse(null, { status: 204 });
}
