// app/api/track/click/route.ts
//
// Registra el evento 'click' por token: se dispara cuando la landing
// (app/l/[token]) carga, es decir, cuando el funcionario hizo clic en el
// enlace del correo. Solo recibe el token en la URL.

import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('t');
  if (!token) return NextResponse.json({ ok: false }, { status: 400 });

  // Evita duplicar el clic si recarga la página
  const { data: existente } = await supabase
    .from('eventos')
    .select('id')
    .eq('token', token)
    .eq('tipo', 'click')
    .maybeSingle();

  if (!existente) {
    await supabase.from('eventos').insert({ token, tipo: 'click' });
  }

  return new NextResponse(null, { status: 204 });
}
